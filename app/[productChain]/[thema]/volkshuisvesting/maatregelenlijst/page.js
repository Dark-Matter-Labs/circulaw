import Link from 'next/link';
import { notFound } from 'next/navigation';

import Header from '@/components/headers';
import NewButton from '@/components/shared/new-button';

// Hidden in production until launch: next.config.js redirects this path away
// unless VOLKSHUISVESTING_LIVE=true. Reports cite this URL, so keep it stable.
export const metadata = {
  title: 'Maatregelenlijst volkshuisvesting - CircuLaw',
  description:
    'Een keuzemenu met maatregelen voor toekomstbestendig bouwen in het gemeentelijke volkshuisvestingsprogramma, gebaseerd op meer dan 30 programma’s.',
  alternates: { canonical: '/bouw/woningen/volkshuisvesting/maatregelenlijst' },
};

// The final sheet goes in /public under this name before launch.
const SHEET = '/maatregelenlijst-volkshuisvesting.xlsx';

export async function generateStaticParams() {
  return [{ productChain: 'bouw', thema: 'woningen' }];
}

export const dynamicParams = false;

export default async function MaatregelenlijstPage(props) {
  const { productChain, thema } = await props.params;
  if (productChain !== 'bouw' || thema !== 'woningen') notFound();

  return (
    <>
      <Header
        title='Maatregelenlijst volkshuisvesting'
        bgColor='bg-green-500'
        imageURL='/big-decoration.png'
      />
      <div className='global-margin p-base my-10 flex max-w-[700px] flex-col gap-y-4 md:my-20'>
        <h2 className='heading-xl-semibold sm:heading-2xl-semibold'>Over de maatregelenlijst</h2>
        <p>
          Welke maatregelen kun je opnemen in je volkshuisvestingsprogramma om toekomstbestendig te
          bouwen? Deze lijst helpt je kiezen. Hij hoort bij de handreikingen die CircuLaw maakte
          voor de provincies Noord-Holland en Fryslân, en bij de algemene handreiking van CircuLaw.
        </p>
        <p>
          Voor de lijst analyseerden we{' '}
          <span className='p-base-semibold'>
            meer dan 30 gepubliceerde volkshuisvestingsprogramma&apos;s
          </span>{' '}
          van grote en kleine gemeenten in heel Nederland. We vulden hem aan met maatregelen uit
          omgevings- en uitvoeringsprogramma&apos;s en uit de databases van CircuLaw en Building
          Balance. Per maatregel zie je welke gemeenten hem al toepassen.
        </p>

        <h3 className='heading-xl-semibold mt-6'>Zo gebruik je de lijst</h3>
        <ul className='ml-6 flex list-outside list-disc flex-col gap-y-4'>
          <li>
            <span className='p-base-semibold'>Het is een keuzemenu.</span> Je hoeft niet alle
            maatregelen over te nemen. Kies wat past bij de situatie in je gemeente, het beleid van
            je provincie en je eigen doelen.
          </li>
          <li>
            <span className='p-base-semibold'>Maak de maatregelen van jezelf.</span> Je mag de
            formulering aanpassen. Gaat een maatregel over meerdere onderwerpen, zoals biobased en
            secundaire materialen? Dan kun je ook één richting kiezen.
          </li>
          <li>
            <span className='p-base-semibold'>Let op stikstof en netcongestie.</span> Veel
            maatregelen helpen hier indirect bij. Voor netcongestie, kijk bij netbewust bouwen en
            renoveren. Voor stikstof, kijk bij bouwlogistiek.
          </li>
        </ul>

        <div className='rounded-cl mt-10 bg-green-50 p-6 md:p-10'>
          <h3 className='heading-xl-semibold mb-6'>Download de maatregelenlijst</h3>
          <NewButton variant='primaryDark' icon='download' href={SHEET} newTab={true}>
            Download maatregelenlijst (Excel)
          </NewButton>
        </div>

        <p className='mt-6'>
          Wil je weten hoe je de maatregelen opneemt in je programma?{' '}
          <Link
            href='/bouw/woningen/volkshuisvesting'
            className='link-interaction text-green-500 underline'
          >
            Lees de aanpak stap voor stap
          </Link>
          .
        </p>
      </div>
    </>
  );
}
