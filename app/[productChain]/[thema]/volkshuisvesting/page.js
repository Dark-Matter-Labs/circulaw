import { notFound } from 'next/navigation';

import Header from '@/components/headers';
import NewButton from '@/components/shared/new-button';

// Hidden in production until launch: next.config.js redirects this path away
// unless VOLKSHUISVESTING_LIVE=true.
export const metadata = {
  title: 'Toekomstbestendig bouwen in het volkshuisvestingsprogramma - CircuLaw',
  description:
    'Elke gemeente maakt een volkshuisvestingsprogramma. Zo neem je daarin circulair en toekomstbestendig bouwen op, met een maatregelenlijst als keuzemenu.',
  alternates: { canonical: '/bouw/woningen/volkshuisvesting' },
};

const THEMES = [
  'Circulair',
  'Energie',
  'Klimaatadaptatie en water',
  'Natuurinclusiviteit en biodiversiteit',
  'Gezonde leefomgeving',
];

export async function generateStaticParams() {
  return [{ productChain: 'bouw', thema: 'woningen' }];
}

export const dynamicParams = false;

export default async function VolkshuisvestingPage(props) {
  const { productChain, thema } = await props.params;
  if (productChain !== 'bouw' || thema !== 'woningen') notFound();

  return (
    <>
      <Header
        title='Toekomstbestendig bouwen in het volkshuisvestingsprogramma'
        bgColor='bg-green-500'
        imageURL='/big-decoration.png'
      />
      <div className='global-margin p-base my-10 flex max-w-[700px] flex-col gap-y-4 md:my-20'>
        <h2 className='heading-xl-semibold sm:heading-2xl-semibold'>
          Het volkshuisvestingsprogramma
        </h2>
        <p>
          Sinds de Wet versterking regie volkshuisvesting maken het Rijk, provincies en gemeenten
          een <span className='p-base-semibold'>volkshuisvestingsprogramma</span>. Gemeenten leveren
          hun programma op <span className='p-base-semibold'>uiterlijk 1 juli 2027</span>,
          provincies op 1 januari 2028. Het programma gaat over meer dan aantallen woningen en
          doelgroepen: ook toekomstbestendig bouwen hoort erin thuis.
        </p>
        <p>
          Veel gemeenten zoeken nog naar de scope en inhoud van hun programma. CircuLaw helpt je om
          de ambities voor toekomstbestendig bouwen op te nemen, en om die goed te laten aansluiten
          op de doelen van je provincie en van buurgemeenten.
        </p>

        <h3 className='heading-xl-semibold mt-6'>De thema&apos;s van toekomstbestendig bouwen</h3>
        <ul className='ml-6 flex list-outside list-disc flex-col gap-y-2'>
          {THEMES.map((theme) => (
            <li key={theme}>{theme}</li>
          ))}
        </ul>
        <p>
          Gebruik je dezelfde indeling als je provincie en buurgemeenten? Dan worden
          programma&apos;s makkelijker te vergelijken, af te stemmen en te monitoren.
        </p>

        <h3 className='heading-xl-semibold mt-6'>Zo pak je het aan</h3>
        <ol className='ml-6 flex list-outside list-decimal flex-col gap-y-4'>
          <li>
            <span className='p-base-semibold'>Inventariseer wat er al is.</span> Begin bij je
            omgevingsvisie en coalitieakkoord, en kijk welke maatregelen je gemeente en provincie al
            nemen.
          </li>
          <li>
            <span className='p-base-semibold'>Sluit aan op de provincie.</span> Koppel je eigen
            ambities aan die van de provincie en aan de afspraken uit de woondeals.
          </li>
          <li>
            <span className='p-base-semibold'>Kies een behapbaar aantal maatregelen.</span> Kies de
            maatregelen met de grootste impact. Niet elke maatregel past in het programma: een deel
            is te specifiek of vooral gericht op de eigen organisatie.
          </li>
          <li>
            <span className='p-base-semibold'>Zet de maatregelen in de tijd.</span> Het programma
            loopt tien jaar. Kies wat je de komende twee à drie jaar oppakt, en wat later relevant
            wordt.
          </li>
          <li>
            <span className='p-base-semibold'>Toets of je doelen haalbaar zijn.</span> Leiden deze
            maatregelen tot je doelen? Zijn er witte vlekken? Wat kun je leren van andere gemeenten?
          </li>
          <li>
            <span className='p-base-semibold'>Werk het uit in een uitvoeringsprogramma.</span> Neem
            dat op als bijlage bij het volkshuisvestingsprogramma, met concrete opgaven per gebied.
          </li>
        </ol>

        <div className='rounded-cl mt-10 bg-green-50 p-6 md:p-10'>
          <h3 className='heading-xl-semibold mb-4'>De maatregelenlijst</h3>
          <p className='mb-6'>
            Een keuzemenu met maatregelen voor toekomstbestendig bouwen, gebaseerd op meer dan 30
            gepubliceerde volkshuisvestingsprogramma&apos;s. Per maatregel zie je welke gemeenten
            hem al toepassen.
          </p>
          <NewButton
            variant='primaryDark'
            icon='arrowRight'
            href='/bouw/woningen/volkshuisvesting/maatregelenlijst'
          >
            Naar de maatregelenlijst
          </NewButton>
        </div>
      </div>
    </>
  );
}
