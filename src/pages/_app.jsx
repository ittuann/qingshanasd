import "@/styles/globals.css";
import React, { Component } from "react";
import Script from "next/script";
import I18n from "@/i18n/i18n";

export default class App extends Component {
  render() {
    const { Component: PageComponent, pageProps } = this.props;
    return (
      /* @case-police-disable */
      <>
        <Script
          id="msc"
          src="/assets/lib/msc.min.js"
          strategy="afterInteractive"
        />
        <Script
          id="cfa"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"88bd8ee90d8f430f83c854149b786eb7"}'
          strategy="afterInteractive"
        />
        <Script
          id="umamiis"
          src="/assets/lib/detection.min.js"
          data-website-id="ed6801de-a80a-452f-ab47-a81ddec2904a"
          strategy="afterInteractive"
        />
        <Script
          id="gtm"
          src="/assets/lib/gtm.min.js"
          strategy="afterInteractive"
        />
        <I18n>
          <PageComponent {...pageProps} />
        </I18n>
      </>
    );
  }
}
