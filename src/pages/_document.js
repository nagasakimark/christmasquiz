import { Html, Head, Main, NextScript } from 'next/document'
import { withBasePath as bp } from '@/helpers/basePath'
import { themeCss, THEME_IDS, STORAGE_KEY } from '@/themes/themes'

// Runs before first paint so the saved theme never flashes the wrong colours.
const NO_FLASH = `(function(){try{var ids=${JSON.stringify(THEME_IDS)};var q=new URLSearchParams(location.search).get('theme')||localStorage.getItem('${STORAGE_KEY}');if(ids.indexOf(q)>-1)document.documentElement.setAttribute('data-theme',q)}catch(e){}})()`

export default function Document () {
	return (
		<Html lang="en">
			<Head>
				<meta charSet="UTF-8" />
				<style id="theme-vars" dangerouslySetInnerHTML={{ __html: themeCss() }} />
				<script dangerouslySetInnerHTML={{ __html: NO_FLASH }} />
				<link rel="icon" href={bp('/favicon.svg')} />
				<link rel="manifest" href={bp('/manifest.webmanifest')} />

				{/* <!-- Meta --> */}
				<meta name="author" content="Cosmo" />
				<meta name="theme-color" content="#3b82f6" />
				<meta name="description" content="The Big Christmas Quiz: a classroom quiz show. Teams guess from movie clips and win mini games." />
				<meta name="robots" content="index, nofollow" />

				{/* <!-- Open Graph --> */}
				<meta property="og:title" content="The Big Christmas Quiz" />
				<meta property="og:type" content="website" />
				<meta property="og:image" content="https://repository-images.githubusercontent.com/593410779/0555ac47-4bd6-49a9-8869-5b1ec84a58f6" />
				<meta property="og:url" content="https://quizi.vercel.app" />
				<meta property="og:description" content="The Big Christmas Quiz: a classroom quiz show. Teams guess from movie clips and win mini games." />

				{/* <!-- Twitter --> */}
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:site" content="@Cosmoart" />
				<meta name="twitter:creator" content="@Cosmoart" />
				<meta name="twitter:title" content="The Big Christmas Quiz" />
				<meta name="twitter:description" content="The Big Christmas Quiz: a classroom quiz show. Teams guess from movie clips and win mini games." />
				<meta name="twitter:image" content="https://repository-images.githubusercontent.com/593410779/0555ac47-4bd6-49a9-8869-5b1ec84a58f6" />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	)
}
