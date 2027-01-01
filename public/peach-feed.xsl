<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="rss/channel/title"/></title>
        <style>
          :root{color-scheme:dark}
          *{box-sizing:border-box}
          body{margin:0;background:#050607;color:#f5efe2;font-family:Quicksand,Comfortaa,system-ui,sans-serif}
          main{max-width:760px;margin:0 auto;padding:48px 20px 72px}
          .eyebrow{letter-spacing:.22em;text-transform:uppercase;color:#e9c46a;font-size:12px;font-weight:700}
          h1{font-size:clamp(32px,7vw,56px);line-height:1.05;margin:14px 0}
          .desc{color:#cfc7b4;line-height:1.65}
          .meta{color:#9d9687;font-size:14px}
          .actions{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 36px}
          .actions a{border:1px solid rgba(233,196,106,.55);border-radius:999px;padding:10px 16px;color:#f3d98b;text-decoration:none;font-weight:700}
          .actions a:hover,.actions a:focus{background:rgba(233,196,106,.14)}
          article{border-top:1px solid rgba(255,255,255,.14);padding:22px 2px}
          article h2{font-size:21px;line-height:1.35;margin:0 0 8px}
          article a{color:#fff;text-decoration:none}
          article a:hover,article a:focus{color:#f3d98b;text-decoration:underline}
          time{color:#9d9687;font-size:14px}
          footer{border-top:1px solid rgba(255,255,255,.14);padding-top:22px;color:#9d9687;line-height:1.6;font-size:14px}
          code{color:#f3d98b;overflow-wrap:anywhere}
        </style>
      </head>
      <body>
        <main>
          <p class="eyebrow">Aero touring · RSS</p>
          <h1><xsl:value-of select="rss/channel/title"/></h1>
          <p class="desc"><xsl:value-of select="rss/channel/description"/></p>
          <p class="meta">Updated <xsl:value-of select="rss/channel/lastBuildDate"/></p>
          <nav class="actions" aria-label="Feed actions">
            <a href="https://sitebytim.github.io/aero-kova/aero/touring/">Aero touring</a>
            <a href="https://sitebytim.github.io/aero-kova/peach-feed.xml">Feed URL</a>
          </nav>
          <xsl:for-each select="rss/channel/item">
            <article>
              <h2><a><xsl:attribute name="href"><xsl:value-of select="link"/></xsl:attribute><xsl:value-of select="title"/></a></h2>
              <time><xsl:value-of select="pubDate"/></time>
            </article>
          </xsl:for-each>
          <footer>
            <p>This is a valid RSS 2.0 feed, styled for browsers with XSLT. To subscribe in a feed reader, add <code>https://sitebytim.github.io/aero-kova/peach-feed.xml</code>.</p>
          </footer>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
