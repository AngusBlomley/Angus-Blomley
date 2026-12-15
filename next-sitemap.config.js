/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.angusblomley.com',
    generateRobotsTxt: true,
    exclude: ["/admin/**", "/private/**", "/websites", "/websites/*"],
    robotsTxtOptions: {
      policies: [
        { userAgent: "*", allow: "/" },
      ],
    },
  };
  