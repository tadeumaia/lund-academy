'use server'

import type { Value as PhoneInputValue } from 'react-phone-number-input'

const AC_API_URL = "https://rafalund.api-us1.com"
const AC_API_KEY = "484ca658bd1fd9f087f5ea1bfc425a4475c5382641d07d86800b699efa93993bea57b052"

// List and Tag IDs
const LEAD_LIST_ID = 91
const TF3060_LIST_ID = 102
const TF3060_TAG_ID = 301

async function findOrCreateContact(data: {
  email: string
  firstName: string
  lastName: string
  phone: PhoneInputValue
}) {
  // First try to find the contact
  const searchResponse = await fetch(
    `${AC_API_URL}/api/3/contacts?email=${encodeURIComponent(data.email)}`,
    {
      headers: {
        'Api-Token': AC_API_KEY,
        'Content-Type': 'application/json',
      },
    },
  )

  const searchData = await searchResponse.json()

  // If contact exists, update it
  if (searchData.contacts && searchData.contacts.length > 0) {
    const existingContact = searchData.contacts[0]
    const updateResponse = await fetch(
      `${AC_API_URL}/api/3/contacts/${existingContact.id}`,
      {
        method: 'PUT',
        headers: {
          'Api-Token': AC_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contact: {
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            phone: data.phone,
          },
        }),
      },
    )

    if (!updateResponse.ok) {
      const updateError = await updateResponse.text()
      throw new Error(`Failed to update contact: ${updateError}`)
    }

    return existingContact.id
  }

  // If contact doesn't exist, create it
  const createResponse = await fetch(`${AC_API_URL}/api/3/contacts`, {
    method: 'POST',
    headers: {
      'Api-Token': AC_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contact: {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
      },
    }),
  })

  if (!createResponse.ok) {
    const createError = await createResponse.text()
    throw new Error(`Failed to create contact: ${createError}`)
  }

  const createData = await createResponse.json()
  return createData.contact.id
}

export async function submitToActiveCampaign(data: {
  name: string
  email: string
  phone: PhoneInputValue
}) {
  if (!AC_API_URL || !AC_API_KEY) {
    throw new Error('ActiveCampaign configuration missing')
  }

  try {
    const [firstName, ...lastNameParts] = data.name.split(' ')
    const lastName = lastNameParts.join(' ')

    // Find or create contact
    const contactId = await findOrCreateContact({
      email: data.email,
      firstName,
      lastName,
      phone: data.phone,
    })

    // Add contact to LEAD list
    const leadListResponse = await fetch(`${AC_API_URL}/api/3/contactLists`, {
      method: 'POST',
      headers: {
        'Api-Token': AC_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contactList: {
          list: LEAD_LIST_ID,
          contact: contactId,
          status: 1,
        },
      }),
    })

    if (!leadListResponse.ok) {
      const leadListError = await leadListResponse.text()
      console.error('Failed to add contact to LEAD list:', leadListError)
    }

    // Add contact to TF3060 list
    const tf3060ListResponse = await fetch(`${AC_API_URL}/api/3/contactLists`, {
      method: 'POST',
      headers: {
        'Api-Token': AC_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contactList: {
          list: TF3060_LIST_ID,
          contact: contactId,
          status: 1,
        },
      }),
    })

    if (!tf3060ListResponse.ok) {
      const tf3060ListError = await tf3060ListResponse.text()
      console.error('Failed to add contact to TF3060 list:', tf3060ListError)
    }

    // Add tf3060 tag to contact
    const tagResponse = await fetch(`${AC_API_URL}/api/3/contactTags`, {
      method: 'POST',
      headers: {
        'Api-Token': AC_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contactTag: {
          contact: contactId,
          tag: TF3060_TAG_ID,
        },
      }),
    })

    if (!tagResponse.ok) {
      const tagError = await tagResponse.text()
      console.error('Failed to add tf3060 tag to contact:', tagError)
    }

    return { success: true }
  } catch (error) {
    console.error('ActiveCampaign Error:', error)
    if (error instanceof Error) {
      throw new Error(`Failed to process signup: ${error.message}`)
    }
    throw new Error('Failed to process signup')
  }
}
