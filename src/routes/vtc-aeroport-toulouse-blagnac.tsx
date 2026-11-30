import { GoogleReviewsConsent } from "@/components/google-reviews-consent";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  Phone,
  MapPin,
  Plane,
  Clock,
  Sparkles,
  Star,
  Calendar,
  CheckCircle2,
  Loader2,
  AlertCircle,
  UserCheck,
  Home as HomeIcon,
  Car,
  BadgeCheck,
  Heart,
  ChevronDown,
} from "lucide-react";
import { BookingFormSection } from "@/components/booking-form";
import { GoogleReviewsRating, GoogleReviewsCount } from "@/components/google-reviews-stats";
import { googleReviewsQueryOptions } from "@/lib/google-reviews.query";
import airportImg from "@/assets/airport-transfer.jpg";

const TITLE = "Transfert aéroport Toulouse-Blagnac et hôtels — Chauffeur privé | EDEN DRIVE VTC";
const DESCRIPTION =
  "Transfert aéroport Toulouse-Blagnac et transferts hôtels en VTC privé. Suivi de vol, accueil pancarte, tarif ferme. Chauffeur privé à Toulouse. Devis immédiat.";

const PHONE_DISPLAY_LOCAL = "06 35 58 58 23";
const PHONE_TEL = "+33635585823";
const WHATSAPP = "https://wa.me/33635585823";
const GOOGLE_REVIEWS_URL = "https://www.google.com/search?q=EDEN+DRIVE+VTC+Toulouse+avis";

const FAQ = [
  {
    q: "Quel est le prix d'un VTC pour l'aéroport Toulouse-Blagnac ?",
    a: "Le tarif d'un transfert VTC vers l'aéroport Toulouse-Blagnac dépend de votre adresse de prise en charge, de l'horaire et du nombre de passagers. Nous vous confirmons un tarif ferme et transparent avant la réservation, sans surprise ni supplément caché.",
  },
  {
    q: "Combien de temps avant mon vol réserver un chauffeur VTC ?",
    a: "Nous recommandons de réserver au moins 24 à 48 heures à l'avance pour garantir la disponibilité d'un chauffeur. Pour les trajets de dernière minute, contactez-nous directement par téléphone ou WhatsApp : nous mettons tout en œuvre pour répondre à votre demande.",
  },
  {
    q: "Le chauffeur suit-il mon vol en cas de retard ?",
    a: "Oui. Nous suivons en temps réel votre numéro de vol. En cas de retard, d'avance ou de changement de terminal, votre chauffeur ajuste automatiquement l'heure de prise en charge — sans frais supplémentaires.",
  },
  {
    q: "Peut-on réserver un transfert retour depuis l'aéroport ?",
    a: "Absolument. Nous assurons les transferts dans les deux sens : aéroport Toulouse-Blagnac vers Toulouse, Blagnac, l'Occitanie ou toute autre destination. Votre chauffeur vous accueille avec pancarte à la sortie de l'aire d'arrivée.",
  },
  {
    q: "Le service est-il disponible tôt le matin ou tard le soir ?",
    a: "Eden Drive VTC est disponible 24h/24 et 7j/7, y compris pour les vols très matinaux, tardifs, de nuit, week-ends et jours fériés. Aucun supplément horaire n'est facturé de manière opaque.",
  },
  {
    q: "Où le chauffeur m'attend-il à l'aéroport Toulouse-Blagnac ?",
    a: "Votre chauffeur vous accueille dans le hall des arrivées, à la sortie de la zone de récupération des bagages, avec une pancarte à votre nom. Il suit votre vol en direct pour être présent dès votre atterrissage, quel que soit le terminal (Hall B, C ou D).",
  },
  {
    q: "Prenez-vous en charge les bagages et équipements volumineux ?",
    a: "Bien sûr. Nos berlines premium disposent d'un coffre spacieux permettant d'accueillir valises, bagages cabine, sacs de golf, poussettes ou équipements sportifs. Précisez simplement vos besoins lors de la réservation pour que nous adaptions le véhicule.",
  },
  {
    q: "Quel véhicule est utilisé pour le transfert aéroport ?",
    a: "Nous mettons à votre disposition une Ford Mondeo gris anthracite, berline premium récente, impeccablement entretenue, climatisée et dotée d'un intérieur cuir noir soigné pour un trajet confortable. Bouteille d'eau offerte et Wi-Fi disponible sur demande.",
  },
  {
    q: "Comment sont fixés les tarifs : au compteur ou au forfait ?",
    a: "Contrairement à un taxi, Eden Drive VTC applique un tarif forfaitaire connu à l'avance, sans compteur. Le prix communiqué au moment de la réservation est ferme : embouteillages, détours ou temps d'attente lié à un vol en retard ne modifient pas le montant final.",
  },
  {
    q: "Quels sont les moyens de paiement acceptés ?",
    a: "Nous acceptons la carte bancaire (paiement à bord ou à distance), les espèces et les virements pour les professionnels. Une facture nominative vous est envoyée par e-mail après la course, utile pour vos notes de frais professionnelles.",
  },
  {
    q: "Peut-on annuler ou modifier une réservation de transfert aéroport ?",
    a: "Oui. Toute modification ou annulation est possible gratuitement jusqu'à quelques heures avant le trajet. Contactez-nous simplement par téléphone, WhatsApp ou e-mail : nous vous confirmons rapidement la mise à jour de votre réservation.",
  },
  { q: "Assurez-vous les transferts depuis et vers les hôtels de Toulouse ?", a: "Oui. Nous assurons les transferts entre votre hôtel, l'aéroport Toulouse-Blagnac, la gare Matabiau et toute autre adresse à Toulouse et en Occitanie. Précisez le nom de votre hôtel dans votre demande pour obtenir un tarif ferme." },
  { q: "Le chauffeur peut-il m'attendre à la sortie de mon hôtel ?", a: "Oui. Votre chauffeur vous attend à l'entrée de votre hôtel, à l'heure exacte convenue, avec une pancarte à votre nom si vous le souhaitez. Il vous accompagne jusqu'au véhicule et gère vos bagages." },

];

export const Route = createFileRoute("/vtc-aeroport-toulouse-blagnac")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://edendrive-vtc.fr/vtc-aeroport-toulouse-blagnac" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://edendrive-vtc.fr/share/airport.jpg" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "https://edendrive-vtc.fr/share/airport.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://edendrive-vtc.fr/vtc-aeroport-toulouse-blagnac" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Transfert aéroport en VTC",
          name: "Transfert aéroport Toulouse-Blagnac en VTC privé",
          description:
            "Transfert privé entre l'aéroport Toulouse-Blagnac et Toulouse, avec suivi de vol, accueil pancarte et tarif ferme annoncé à l'avance. Chauffeur privé EDEN DRIVE VTC, disponible 24h/24 et 7j/7.",
          provider: {
            "@type": "LocalBusiness",
            name: "EDEN DRIVE VTC",
            telephone: "+33635585823",
            url: "https://www.edendrive-vtc.fr",
            address: {
              "@type": "PostalAddress",
              streetAddress: "3 rue Suzanne Valadon",
              postalCode: "31850",
              addressLocality: "Montrabé",
              addressRegion: "Occitanie",
              addressCountry: "FR",
            },
          },
          areaServed: [
            { "@type": "City", name: "Toulouse" },
            { "@type": "City", name: "Blagnac" },
            { "@type": "City", name: "Montrabé" },
            { "@type": "City", name: "Colomiers" },
            { "@type": "City", name: "Balma" },
          ],
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            description:
              "Tarif ferme annoncé à l'avance, incluant le suivi de vol, l'accueil pancarte et l'attente.",
            availability: "https://schema.org/InStock",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(googleReviewsQueryOptions());
  },
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <figure className="mx-auto max-w-5xl px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
        <img
          src="/chauffeur-prive-toulouse-aeroport-blagnac-ford-mondeo.webp"
          alt="Ford Mondeo Vignale gris foncé d'EDEN DRIVE VTC, chauffeur privé devant l'aéroport de Toulouse-Blagnac"
          title="Chauffeur privé VTC à l'aéroport Toulouse-Blagnac – EDEN DRIVE VTC"
          width={1920}
          height={1072}
          loading="eager"
          fetchPriority="high"
          className="h-auto w-full rounded-2xl border border-border/60 object-cover shadow-xl"
        />
        <figcaption className="mt-4 text-center text-sm text-muted-foreground">
          Transfert aéroport Toulouse-Blagnac en berline avec chauffeur privé
        </figcaption>
      </figure>
      <Advantages />
      <HowItWorks />
      <HotelTransfers />
      <WhyUs />
      <TestimonialsBlock />
      <Faq />
      <OtherServices />
      <BookingForm />
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-silver/15 bg-black/95 shadow-[0_1px_0_0_rgba(192,192,192,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" aria-label="EDEN DRIVE VTC" className="inline-flex items-center">
          <img src="/logo.png" alt="EDEN DRIVE VTC" className="h-16 w-auto object-contain" />
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <a href="#reserver" className="text-sm text-muted-foreground transition-colors hover:text-silver">
            Réservation
          </a>
          <a href="#avantages" className="text-sm text-muted-foreground transition-colors hover:text-silver">
            Avantages
          </a>
          <a href="#faq" className="text-sm text-muted-foreground transition-colors hover:text-silver">
            FAQ
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="btn-silver inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest"
          >
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY_LOCAL}
          </a>
        </div>
        <a
          href={`tel:${PHONE_TEL}`}
          aria-label="Appeler EDEN DRIVE VTC"
          className="btn-silver inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden"
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] w-full overflow-hidden">
      <img
        src={airportImg}
        alt="Chauffeur VTC Eden Drive déposant un client à l'aéroport Toulouse-Blagnac"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} aria-hidden="true" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-veil)" }} aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-24 md:justify-center">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-silver/40 bg-black/30 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-silver backdrop-blur">
            <Plane className="h-3.5 w-3.5" /> Aéroport Toulouse-Blagnac
          </div>

          <h1 className="font-display text-4xl leading-[1.05] text-ivory sm:text-5xl md:text-6xl">
            Chauffeur VTC pour transfert{" "}
            <span className="text-silver-gradient">aéroport Toulouse-Blagnac</span>
          </h1>
          <div className="hairline my-6 w-40" />
          <p className="max-w-2xl text-base text-ivory/85 sm:text-lg">
            Voyagez sereinement avec Eden Drive VTC. Votre chauffeur privé vous accompagne pour vos
            trajets vers et depuis l'aéroport Toulouse-Blagnac avec ponctualité, confort et discrétion.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#reserver"
              className="btn-silver inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest sm:w-auto"
            >
              <Calendar className="h-4 w-4" /> Réserver mon trajet
            </a>
            <a
              href="#reserver"
              className="btn-silver inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest sm:w-auto"
            >
              <Sparkles className="h-4 w-4" /> Demander un devis
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-widest text-ivory/60">
            <span className="flex items-center gap-2"><Plane className="h-4 w-4 text-silver" /> Suivi de vol</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-silver" /> 24h/24 · 7j/7</span>
            <span className="flex items-center gap-2"><Star className="h-4 w-4 text-silver" /> Service 5 étoiles</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Advantages ---------- */
function Advantages() {
  const items = [
    { icon: UserCheck, title: "Chauffeur professionnel", text: "Chauffeur VTC certifié, expérimenté et discret, à votre écoute." },
    { icon: Plane, title: "Suivi des horaires de vol", text: "Nous adaptons votre prise en charge en temps réel selon l'heure d'arrivée ou de départ." },
    { icon: HomeIcon, title: "Prise en charge à domicile ou hôtel", text: "Départ depuis votre adresse, votre hôtel ou votre lieu de rendez-vous à Toulouse et alentours." },
    { icon: Car, title: "Véhicule confortable et propre", text: "Berline premium impeccable, eau à disposition, climatisation, silence et confort absolu." },
  ];
  return (
    <section id="avantages" className="relative border-t border-border/40 bg-onyx py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-silver">Aéroport Toulouse-Blagnac</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Votre transfert aéroport en toute{" "}
            <em className="text-silver-gradient not-italic">tranquillité</em>
          </h2>
          <div className="hairline mx-auto my-6 w-24" />
          <p className="text-muted-foreground">
            Évitez le stress du stationnement, des transports en commun ou des taxis. Eden Drive VTC
            vous propose un service de transport privé adapté à vos horaires.
          </p>
        </div>
        <div className="mt-16 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <article key={s.title} className="luxe-card group rounded-2xl p-7">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-silver/30 bg-silver/5">
                <s.icon className="h-5 w-5 text-silver" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */
function HowItWorks() {
  const steps = [
    { n: "01", title: "Réservez votre trajet", text: "En ligne via notre formulaire ou par téléphone. Confirmation rapide et tarif ferme." },
    { n: "02", title: "Votre chauffeur prépare la prise en charge", text: "Suivi de vol, itinéraire optimisé et coordonnées transmises avant le rendez-vous." },
    { n: "03", title: "Profitez d'un trajet confortable", text: "Voyagez sereinement jusqu'à votre destination dans une berline haut de gamme." },
  ];
  return (
    <section className="section-light relative border-t border-border/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-silver">Réservation simplifiée</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Comment fonctionne votre <em className="text-silver-gradient not-italic">réservation</em> ?
          </h2>
          <div className="hairline mx-auto my-6 w-24" />
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="luxe-card relative rounded-2xl p-7">
              <div className="font-display text-5xl text-silver-gradient">{s.n}</div>
              <h3 className="mt-4 font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HotelTransfers() {
  return (
    <section id="transferts-hotels" className="section-light scroll-mt-28 border-t border-border/40 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="text-center font-display text-4xl leading-tight tracking-normal sm:text-5xl">Transferts hôtels à Toulouse et en Occitanie</h2>
        <div className="hairline mx-auto my-6 w-24" />
        <div className="mt-10 space-y-6 leading-relaxed text-muted-foreground">
          <p>Au-delà des aéroports, EDEN DRIVE VTC assure vos transferts depuis et vers tous les hôtels, palaces et résidences de Toulouse et de sa région. Prise en charge à votre hôtel, dépose à l'aéroport Toulouse-Blagnac, à la gare Matabiau ou à toute autre adresse, avec un tarif ferme annoncé à l'avance.</p>
          <p>Que vous soyez un voyageur d'affaires, un couple en week-end ou une famille en séjour, votre chauffeur vous attend à l'entrée de votre hôtel, à l'heure exacte convenue. Véhicule premium, discrétion absolue, ponctualité irréprochable : votre séjour commence et se termine sereinement.</p>
          <p>Nous desservons les principaux hôtels de Toulouse (Capitole, Compans-Caffarelli, Wilson, Matabiau, Blagnac) et de la région (hôtels de luxe, palaces, résidences d'affaires). Précisez le nom de votre hôtel dans votre demande : nous vous communiquons un tarif ferme immédiatement.</p>
          <Link to="/mise-a-disposition-chauffeur-toulouse" className="inline-block underline underline-offset-4 transition-colors hover:text-foreground">Besoin d'un chauffeur à disposition pendant votre séjour ? Découvrez notre service de mise à disposition →</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why us ---------- */
function WhyUs() {
  const items = [
    { icon: BadgeCheck, title: "Chauffeur VTC professionnel", text: "Basé à Toulouse, formé aux exigences du service premium et parfaitement au fait des accès de l'aéroport Toulouse-Blagnac." },
    { icon: Sparkles, title: "Service personnalisé", text: "Chaque trajet est pensé pour vous : itinéraire, horaires, attentions particulières, bagages volumineux." },
    { icon: Clock, title: "Ponctualité", text: "Arrivée systématique en avance, suivi de vol en temps réel, aucune improvisation." },
    { icon: Heart, title: "Relation client privilégiée", text: "Un interlocuteur unique, disponible et à l'écoute, pour une confiance qui s'installe dans la durée." },
  ];
  return (
    <section className="relative border-t border-border/40 bg-onyx py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-silver">Eden Drive VTC</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Pourquoi choisir <em className="text-silver-gradient not-italic">Eden Drive VTC</em> ?
          </h2>
          <div className="hairline mx-auto my-6 w-24" />
        </div>
        <div className="mt-16 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <article key={s.title} className="luxe-card rounded-2xl p-7">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-silver/30 bg-silver/5">
                <s.icon className="h-5 w-5 text-silver" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <a
            href="#reserver"
            className="btn-silver inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest"
          >
            <Calendar className="h-4 w-4" /> Réserver mon trajet
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function TestimonialsBlock() {
  const reviews = [
    {
      name: "Sarah Vrancken",
      text: "J'utilise Eden Drive pour le transport école maison des enfants et mes trajets personnels depuis plusieurs années. Le chauffeur hyper gentil est toujours à l'heure, la voiture impeccable, une conduite parfaite et toujours disponible. Je recommande vivement. Merci Mr Lopez!!",
    },
    {
      name: "Laurence Favre",
      text: "Nous avons fait appel à Fabrice pour un long trajet, et nous avons apprécié notre voyage. Le confort, la conduite et la gentillesse de Fabrice nous ont permis de ne pas voir passer le temps pendant nos 2 heures de trajet. Petite attention de la part de Fabrice qui montre tout son professionnalisme : des bouteilles d'eau fraîches nous ont été offertes pour braver cette chaleur. Je recommande à 200%",
    },
    {
      name: "Mariam Jbilou",
      text: "Très très bon chauffeur, TRÈS PROFESSIONNEL, rapide, efficace, véhicule très propre !",
    },
    {
      name: "Karen Le Boulanger",
      text: "Service impeccable, qui s'adapte aux demandes particulières des clients avec un service chaleureux. Au top, je recommande.",
    },
  ];
  return (
    <section className="section-light relative border-t border-border/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-silver">Avis clients</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Ils nous font <em className="text-silver-gradient not-italic">confiance</em>
          </h2>
          <div className="hairline mx-auto my-6 w-24" />
        </div>

        <GoogleReviewsConsent>
        <div className="mt-12 flex justify-center">
          <div className="luxe-card w-full max-w-xl rounded-2xl p-8 text-center sm:p-10">
            <div className="flex flex-col items-center gap-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-silver/30 bg-silver/5 px-4 py-1.5 text-silver">
                <span className="text-xs uppercase tracking-[0.2em]">Avis Google</span>
              </div>
              <GoogleReviewsRating />
              <GoogleReviewsCount />
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener"
                className="btn-silver inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest"
              >
                Laissez un avis
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.name} className="luxe-card flex h-full flex-col rounded-2xl p-7">
              <div className="flex gap-1 text-silver">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-ivory/90">
                « {r.text} »
              </blockquote>
              <figcaption className="mt-6 border-t border-border/60 pt-4">
                <div className="font-medium">{r.name}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        </GoogleReviewsConsent>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="relative border-t border-border/40 bg-onyx py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-silver">Questions fréquentes</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            <em className="text-silver-gradient not-italic">FAQ</em> transfert aéroport
          </h2>
          <div className="hairline mx-auto my-6 w-24" />
        </div>
        <div className="mt-10 space-y-3">
          {FAQ.map((item, i) => {
            const open = openIdx === i;
            return (
              <div key={item.q} className="luxe-card rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={open}
                >
                  <span className="font-display text-lg text-ivory">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-silver transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OtherServices() {
  return (
    <section className="section-light border-t border-border/40 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="font-display text-2xl sm:text-3xl">Nos autres prestations</h2>
        <p className="mt-3 text-sm text-muted-foreground">Découvrez également nos autres services de chauffeur privé à Toulouse.</p>
        <nav aria-label="Nos autres prestations" className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-8">
            <Link to="/chauffeur-prive-toulouse" className="underline underline-offset-4 transition-colors hover:text-silver">Chauffeur privé Toulouse</Link>
            <Link to="/vtc-gare-matabiau-toulouse" className="underline underline-offset-4 transition-colors hover:text-silver">Transfert Gare Toulouse Matabiau</Link>
            <Link to="/chauffeur-vtc-entreprise-toulouse" className="underline underline-offset-4 transition-colors hover:text-silver">Déplacements professionnels</Link>
        </nav>
      </div>
    </section>
  );
}

/* ---------- Booking form ---------- */
function BookingForm() {
  return (
    <BookingFormSection
      sectionClassName="section-light relative border-t border-border/40 py-24 sm:py-32"
      title={<em className="text-silver-gradient not-italic">Estimation/Réservation en ligne</em>}
      subtitle="Complétez le formulaire, nous vous confirmons rapidement un tarif ferme."
      fromPlaceholder="Adresse ou aéroport"
    />
  );
}
function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">
        {label}
        {required && <span className="text-silver"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background/60 px-4 py-3 text-sm outline-none transition focus:border-silver"
      />
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <img src="/logo.png" alt="EDEN DRIVE VTC" className="h-14 w-auto object-contain" />
          <div className="font-display text-2xl uppercase tracking-[0.15em] text-ivory">EDEN DRIVE VTC</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center justify-center gap-2">
              <MapPin className="h-4 w-4 text-silver" /> Toulouse · Blagnac · Occitanie
            </li>
            <li className="flex items-center justify-center gap-2">
              <Clock className="h-4 w-4 text-silver" /> Ouvert 24h/24, 7j/7
            </li>
          </ul>
          <div className="flex w-full max-w-md flex-col gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="btn-silver inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest"
            >
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY_LOCAL}
            </a>
            <a
              href="#reserver"
              className="btn-silver inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest"
            >
              <Calendar className="h-4 w-4" /> Réserver
            </a>
          </div>
        </div>

        <div className="hairline my-8" />

        <div className="grid gap-6 text-center sm:grid-cols-2">
          <div>
            <div className="mb-3 text-xs uppercase tracking-[0.25em] text-silver">Services</div>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/chauffeur-prive-toulouse" className="hover:text-silver">Chauffeur privé Toulouse</Link>
              <Link to="/vtc-aeroport-toulouse-blagnac" className="hover:text-silver">Transfert Aéroport Toulouse-Blagnac</Link>
              <Link to="/vtc-gare-matabiau-toulouse" className="hover:text-silver">Transfert Gare Toulouse Matabiau</Link>
              <Link to="/chauffeur-vtc-entreprise-toulouse" className="hover:text-silver">Déplacements professionnels</Link>
            </nav>
          </div>
          <div>
            <div className="mb-3 text-xs uppercase tracking-[0.25em] text-silver">Liens utiles</div>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-silver">Accueil</Link>
              <Link to="/mentions-legales" className="hover:text-silver">Mentions légales</Link>
              <Link to="/politique-confidentialite" className="hover:text-silver">Politique de confidentialité</Link>
              <button
                type="button"
                onClick={() => window.Cookiebot?.renew()}
                className="transition-colors hover:text-silver"
              >
                Gérer mes cookies
              </button>
            </nav>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} EDEN DRIVE VTC — Chauffeur VTC Toulouse. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

/* ---------- WhatsApp floating (mobile) ---------- */
function WhatsAppFloating() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter EDEN DRIVE VTC sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 active:scale-105 md:hidden"
      style={{ backgroundColor: "#25D366" }}
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="#ffffff" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.001 3.2C8.937 3.2 3.2 8.937 3.2 16c0 2.257.594 4.457 1.723 6.397L3.2 28.8l6.55-1.7A12.77 12.77 0 0 0 16.001 28.8C23.064 28.8 28.8 23.063 28.8 16S23.064 3.2 16.001 3.2zm0 23.36a10.53 10.53 0 0 1-5.365-1.467l-.384-.228-3.887 1.009 1.037-3.788-.25-.39A10.53 10.53 0 0 1 5.44 16c0-5.822 4.738-10.56 10.561-10.56 5.822 0 10.56 4.738 10.56 10.56 0 5.822-4.738 10.56-10.56 10.56zm5.79-7.905c-.317-.159-1.876-.926-2.167-1.032-.291-.106-.503-.159-.715.159-.212.317-.82 1.032-1.005 1.244-.185.212-.371.238-.688.079-.317-.159-1.339-.494-2.55-1.574-.943-.841-1.58-1.88-1.765-2.197-.185-.317-.02-.489.139-.647.143-.142.317-.371.476-.556.159-.185.212-.317.317-.529.106-.212.053-.397-.027-.556-.079-.159-.715-1.723-.98-2.36-.258-.62-.52-.536-.715-.546l-.609-.011c-.212 0-.556.079-.847.397-.291.317-1.111 1.085-1.111 2.65 0 1.564 1.137 3.076 1.296 3.288.159.212 2.239 3.418 5.424 4.792.759.328 1.35.523 1.812.669.761.242 1.454.208 2.001.126.611-.091 1.876-.767 2.141-1.508.265-.741.265-1.376.185-1.508-.079-.132-.291-.212-.608-.371z"/>
      </svg>
    </a>
  );
}
