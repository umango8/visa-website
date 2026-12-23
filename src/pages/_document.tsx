import { Html, Head, Main, NextScript, type DocumentProps } from 'next/document';

export default function Document(props: DocumentProps) {
  const pageProps = props?.__NEXT_DATA__?.props?.pageProps as { bodyClass?: string } | undefined;
  const bodyClass = pageProps?.bodyClass || '';
  const htmlClass = bodyClass ? `no-js ${bodyClass}` : 'no-js';

  return (
    <Html lang="ru" className={htmlClass}>
      <Head />
      <body>
        <script
          id="no-js"
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.replace('no-js', 'js');",
          }}
        />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
