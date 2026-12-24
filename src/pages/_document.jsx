import { Html, Head, Main, NextScript } from "next/document";
import React, { Component } from "react";

export default class Document extends Component {
  render() {
    return (
      /* @case-police-disable */
      <Html lang="en">
        <Head />
        <body>
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-MQP9L9FC"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            ></iframe>
          </noscript>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
