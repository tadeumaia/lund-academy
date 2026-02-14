/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://www.lundacademy.com.br',
  generateRobotsTxt: true,
  generateIndexSitemap: false
}
