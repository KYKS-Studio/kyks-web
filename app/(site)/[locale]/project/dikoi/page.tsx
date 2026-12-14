import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Fredoka, Nunito } from "next/font/google";
import Image from "next/image";

const fredoka = Fredoka({
	subsets: ["latin"],
	weight: "600",
	variable: "--font-dikoi-display",
	display: "swap",
});

const nunito = Nunito({
	subsets: ["latin"],
	variable: "--font-dikoi-sans",
	display: "swap",
});

// Dikoi n'existe qu'en français : la page reste en français pour les deux langues du site.
// À la sortie : ajouter les liens App Store et Google Play aux badges (`href`), retirer `soon`.
export const metadata: Metadata = {
	title: "Dikoi — Lis vite, entends la phrase",
	description:
		"Dikoi, le jeu de mots qui se lit à voix haute, seul ou en soirée sur un seul téléphone. Un projet KYKS.",
	robots: { index: false, follow: false, noarchive: true, nosnippet: true },
	alternates: { canonical: null },
};

type Storyboard = {
	eyebrow: string;
	title: string;
	body: string;
	image: string;
	alt: string;
};

const PILLARS = [
	{
		title: "Seul",
		body: "Dikoi t'écoute et valide dès que la phrase sort. 200 cartes offertes, des indices, des étoiles.",
	},
	{
		title: "Chaque jour",
		body: "Le défi du jour : 5 phrases, les mêmes pour tout le monde. Garde ta série.",
	},
	{
		title: "À plusieurs",
		body: "Un téléphone, toute la bande : en équipes ou chacun pour soi, de 2 à 20 joueurs.",
	},
];

const STORYBOARDS: Storyboard[] = [
	{
		eyebrow: "L'accueil",
		title: "Deux façons de jouer.",
		body: "Seul face au micro, ou à plusieurs autour d'un téléphone. Le défi du jour attend en haut, avec ta série.",
		image: "/dikoi/screen-1.png",
		alt: "Accueil de Dikoi : le défi du jour, la carte orange « Dikoi t'écoute » pour le solo et la carte bleu nuit « Un téléphone, toute la bande » pour la soirée.",
	},
	{
		eyebrow: "Le solo",
		title: "Lis-la vite, d'une seule traite.",
		body: "« Croasse en ». Dis-le à voix haute, plus vite, encore. Dikoi compare ce qu'il entend et valide dès que la vraie phrase sort. Pas de micro sous la main ? Le clavier marche aussi.",
		image: "/dikoi/screen-2.png",
		alt: "Une carte du solo : « Croasse en », avec le micro qui écoute et les boutons Indice, Clavier et Passer.",
	},
	{
		eyebrow: "Trouvé !",
		title: "Croissant.",
		body: "Trois étoiles si tu vas vite sans indice. Ta voix n'est jamais enregistrée : le texte sert à valider la carte, puis il est oublié.",
		image: "/dikoi/screen-3.png",
		alt: "Écran « Trouvé ! » de Dikoi : « Croasse en » devient « Croissant », trois étoiles et +30 points.",
	},
	{
		eyebrow: "Le défi du jour",
		title: "Cinq phrases, une par une.",
		body: "Les mêmes pour tout le monde, chaque jour. Le bilan se partage sans dévoiler une seule réponse.",
		image: "/dikoi/screen-4.png",
		alt: "Une carte du défi du jour : « Débat arqué, ment », phrase 1 sur 5.",
	},
	{
		eyebrow: "La soirée",
		title: "Passe le téléphone.",
		body: "En équipes ou chacun pour soi, de 2 à 20 joueurs. Le lecteur lit, son équipe devine, le chrono tourne. 150 cartes de soirée offertes.",
		image: "/dikoi/screen-5.png",
		alt: "Écran de la soirée : « Passe le téléphone à Jules », lecteur de l'équipe Corail.",
	},
];

const STACK = [
	{ label: "Flutter", detail: "iOS et Android, un seul codebase." },
	{
		label: "Reconnaissance vocale",
		detail: "Celle du téléphone. L'app ne reçoit que du texte, et ne le garde pas.",
	},
	{ label: "Pas de compte", detail: "Ni pub ni suivi. La progression reste sur le téléphone." },
	{ label: "Firebase", detail: "Les packs exclusifs le temps d'un événement, en Europe." },
	{ label: "RevenueCat", detail: "Packs et Dikoi Pass, en achats uniques." },
	{ label: "Contenu maison", detail: "Plus de 1 000 cartes originales, en français." },
];

// Palette de l'app (lib/core/theme/tokens.dart de Dikoi).
const CREAM = "#FFF4E4";
const CREAM_LINE = "#F1E6D3";
const INK = "#1F1A3D";
const INK_SOFT = "#4A4568";
const CORAL = "#FF5B47";
const LAGOON = "#12B5A6";
const SUN = "#FFC93C";

// Noms attendus par les composants communs aux pages projet.
const BG_TOP = CREAM;
const TEXT = INK;
const MUTED = INK_SOFT;
const DIVIDER = CREAM_LINE;
const SURFACE = "#FFFFFF";
const SURFACE_ALT = "#FFFBF4";
const PINK = CORAL;
const LIME = CORAL;
const PILLAR_ACCENTS = [CORAL, SUN, LAGOON];
const STORY_ACCENTS = [CORAL, CORAL, LAGOON, SUN, CORAL];
const DISPLAY = "var(--font-dikoi-display), system-ui, sans-serif";
/** L'ombre « autocollant » des cartes de l'app : décalée, sans flou. */
const STICKER = `6px 6px 0 ${INK}`;

function AppleLogo({ size = 22 }: { size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			role="img"
		>
			<path d="M17.564 13.02c-.026-2.65 2.163-3.919 2.262-3.98-1.232-1.801-3.15-2.048-3.834-2.079-1.634-.165-3.19.962-4.02.962-.833 0-2.108-.937-3.464-.912-1.783.026-3.428 1.037-4.348 2.633-1.855 3.213-.474 7.968 1.334 10.578.88 1.28 1.93 2.716 3.303 2.665 1.327-.053 1.826-.86 3.43-.86 1.605 0 2.055.86 3.457.833 1.427-.026 2.331-1.302 3.204-2.585 1.008-1.484 1.423-2.923 1.447-2.998-.031-.014-2.773-1.065-2.798-4.203M14.968 5.297C15.7 4.41 16.19 3.19 16.056 1.98c-1.038.041-2.293.688-3.05 1.575-.68.786-1.273 2.038-1.114 3.223 1.157.09 2.34-.588 3.076-1.482" />
		</svg>
	);
}

function GooglePlayLogo({ size = 22 }: { size?: number }) {
	return (
		<svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" role="img">
			<path
				d="M3.609 1.814L13.792 12 3.61 22.186a1.5 1.5 0 01-.61-1.21V3.024c0-.478.234-.9.61-1.21z"
				fill="#00C3FF"
			/>
			<path
				d="M16.807 8.917l-2.518 2.518L4.243 1.39a1.5 1.5 0 01.746.199l11.818 7.328z"
				fill="#00E676"
			/>
			<path
				d="M20.16 10.995a1.5 1.5 0 010 2.61l-3.354 2.077-2.517-2.517 2.517-2.518 3.354 2.348z"
				fill="#FFC107"
			/>
			<path
				d="M16.807 15.083L4.99 22.41a1.5 1.5 0 01-.747.2l10.046-10.045 2.518 2.518z"
				fill="#FF3D00"
			/>
		</svg>
	);
}

function StoreBadge({
	kind,
	overline,
	label,
	soon,
	href,
}: {
	kind: "apple" | "play";
	overline: string;
	label: string;
	/** Pastille « Bientôt » — attendue quand le badge n'a pas de `href`. */
	soon?: string;
	/** Fourni quand le store est ouvert : le badge devient un lien. */
	href?: string;
}) {
	const logo = kind === "apple" ? <AppleLogo size={28} /> : <GooglePlayLogo size={28} />;

	if (href) {
		return (
			<a
				href={href}
				target="_blank"
				rel="noreferrer noopener"
				className="inline-flex flex-1 items-center gap-3 rounded-2xl px-5 py-3 transition-transform hover:-translate-y-0.5"
				style={{ background: TEXT, color: BG_TOP }}
				aria-label={`${overline} ${label}`}
			>
				{logo}
				<span className="flex flex-col leading-tight">
					<span
						className="text-[10px] font-semibold uppercase tracking-[0.16em]"
						style={{ color: `${BG_TOP}CC` }}
					>
						{overline}
					</span>
					<span className="text-xl font-extrabold tracking-[-0.01em]">{label}</span>
				</span>
			</a>
		);
	}

	return (
		<div
			className="relative inline-flex flex-1 cursor-not-allowed items-center gap-3 rounded-2xl border px-5 py-3"
			style={{ borderColor: DIVIDER, background: SURFACE_ALT, color: MUTED, opacity: 0.75 }}
			aria-disabled="true"
			aria-label={`${label} — ${soon}`}
		>
			{logo}
			<span className="flex flex-col leading-tight">
				<span
					className="text-[10px] font-semibold uppercase tracking-[0.16em]"
					style={{ color: MUTED }}
				>
					{overline}
				</span>
				<span className="text-xl font-extrabold tracking-[-0.01em]" style={{ color: TEXT }}>
					{label}
				</span>
			</span>
			<span
				className="absolute -top-2 right-3 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em]"
				style={{ background: PINK, color: BG_TOP }}
			>
				{soon}
			</span>
		</div>
	);
}

function ArrowLink({ href, label }: { href: string; label: string }) {
	return (
		<Link
			href={href}
			className="group flex items-center justify-between py-4 text-base"
			style={{ color: TEXT }}
		>
			<span>{label}</span>
			<span
				aria-hidden
				className="transition-transform group-hover:translate-x-1"
				style={{ color: LIME }}
			>
				→
			</span>
		</Link>
	);
}
export default async function DikoiProjectPage({
	params,
}: {
	params: Promise<{ locale: Locale }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<div
			lang="fr"
			className={`${fredoka.variable} ${nunito.variable} relative isolate min-h-screen overflow-hidden antialiased`}
			style={{
				background: CREAM,
				color: INK,
				fontFamily: "var(--font-dikoi-sans), system-ui, sans-serif",
			}}
		>
			{/* HERO */}
			<section className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 md:px-10 md:pt-28">
				<span
					className="inline-flex h-6 items-center rounded-full px-3 text-xs font-bold uppercase tracking-[0.24em]"
					style={{ background: INK, color: CREAM }}
				>
					Un projet KYKS · 2026
				</span>

				<div className="mt-10 grid gap-12 md:grid-cols-[1fr_auto] md:items-end">
					<div>
						<h1
							className="text-[clamp(3.5rem,10vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.02em]"
							style={{ fontFamily: DISPLAY }}
						>
							Dikoi
							<span style={{ color: CORAL }}>?</span>
						</h1>
						<p
							className="mt-6 max-w-2xl text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight"
							style={{ fontFamily: DISPLAY, color: CORAL }}
						>
							Lis vite. Entends la phrase.
						</p>
						<p
							className="mt-6 max-w-xl text-base leading-relaxed md:text-lg"
							style={{ color: MUTED }}
						>
							Le jeu de mots qui se lit à voix haute, seul ou en soirée, sur un seul téléphone.
						</p>
					</div>
					<Image
						src="/dikoi/app-icon.png"
						alt="Icône de l'app Dikoi : une bulle de dialogue orange avec un point d'interrogation, sur fond crème"
						width={140}
						height={140}
						priority
						className="rounded-[22%]"
						style={{ width: 140, height: 140, boxShadow: STICKER, border: `3px solid ${INK}` }}
					/>
				</div>

				<div className="mt-14 h-[3px] w-full rounded-full" style={{ background: INK }} />

				<p className="mt-10 max-w-3xl text-lg leading-relaxed md:text-xl" style={{ color: MUTED }}>
					« Bonn nappe petit » ne veut rien dire. Lis-le à voix haute, plus vite, encore… « Bon
					appétit ! » Dikoi, ce sont des cartes de mots absurdes qui cachent une vraie phrase. Seul,
					Dikoi t'écoute et valide dès que tu la prononces. En soirée, le téléphone passe de main en
					main.
				</p>

				<div className="mt-12 grid gap-5 md:grid-cols-3">
					{PILLARS.map((p, i) => (
						<div
							key={p.title}
							className="rounded-3xl border-[3px] p-6"
							style={{ borderColor: INK, background: SURFACE, boxShadow: STICKER }}
						>
							<div
								className="inline-block rounded-full px-3 py-1 text-lg font-semibold"
								style={{ fontFamily: DISPLAY, background: PILLAR_ACCENTS[i % 3], color: INK }}
							>
								{p.title}
							</div>
							<p className="mt-4 text-base leading-relaxed" style={{ color: TEXT }}>
								{p.body}
							</p>
						</div>
					))}
				</div>
			</section>

			{/* STORYBOARDS */}
			<section className="relative mx-auto max-w-6xl px-6 py-24 md:px-10">
				<div className="flex flex-col gap-32 md:gap-40">
					{STORYBOARDS.map((s, i) => {
						const accent = STORY_ACCENTS[i % STORY_ACCENTS.length];
						return (
							<article
								key={s.image}
								className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
									i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
								}`}
							>
								<div>
									<div
										className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.24em]"
										style={{ color: INK }}
									>
										<span
											className="inline-block h-3 w-3 rounded-full"
											style={{ background: accent }}
										/>
										{s.eyebrow}
									</div>
									<h2
										className="mt-4 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.01em]"
										style={{ fontFamily: DISPLAY }}
									>
										{s.title}
									</h2>
									<p
										className="mt-6 max-w-md text-base leading-relaxed md:text-lg"
										style={{ color: MUTED }}
									>
										{s.body}
									</p>
									<div
										className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]"
										style={{ color: MUTED }}
									>
										<span
											className="inline-block h-[3px] w-8 rounded-full"
											style={{ background: accent }}
										/>
										{`0${i + 1} / 05`}
									</div>
								</div>
								<div className="relative mx-auto w-full max-w-[380px]">
									<div
										className="relative overflow-hidden rounded-[32px] border-[3px]"
										style={{
											borderColor: INK,
											background: SURFACE,
											boxShadow: `10px 10px 0 ${accent}`,
										}}
									>
										<Image
											src={s.image}
											alt={s.alt}
											width={860}
											height={1870}
											className="h-auto w-full"
											sizes="(min-width: 768px) 380px, 100vw"
											priority={i === 0}
										/>
									</div>
								</div>
							</article>
						);
					})}
				</div>
			</section>

			{/* STACK */}
			<section className="relative" style={{ background: INK, color: CREAM }}>
				<div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
					<div
						className="text-xs font-extrabold uppercase tracking-[0.24em]"
						style={{ color: SUN }}
					>
						Stack
					</div>
					<h2
						className="mt-4 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.01em]"
						style={{ fontFamily: DISPLAY }}
					>
						Sous le capot.
					</h2>

					<ul className="mt-12 grid gap-4 md:grid-cols-3">
						{STACK.map((item) => (
							<li
								key={item.label}
								className="rounded-3xl p-6 md:p-7"
								style={{ background: "#2E2858" }}
							>
								<div className="text-lg font-extrabold">{item.label}</div>
								<div className="mt-2 text-sm leading-relaxed" style={{ color: "#D9D5F0" }}>
									{item.detail}
								</div>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* STATUS + LINKS */}
			<section className="relative mx-auto max-w-6xl px-6 py-24 md:px-10">
				<div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20">
					<div>
						<div
							className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em]"
							style={{ background: SUN, color: INK }}
						>
							<span className="inline-block h-2 w-2 rounded-full" style={{ background: INK }} />
							Bientôt sur iPhone et Android
						</div>
						<h2
							className="mt-6 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[0.98] tracking-[-0.01em]"
							style={{ fontFamily: DISPLAY }}
						>
							Statut
						</h2>
						<p
							className="mt-6 max-w-xl text-base leading-relaxed md:text-lg"
							style={{ color: MUTED }}
						>
							Dikoi arrive sur l'App Store et Google Play, en français. Le jeu est gratuit ; les
							packs Ciné et séries, Chansons et Après minuit, et le Dikoi Pass qui les réunit, sont
							en option.
						</p>
					</div>

					<div
						className="rounded-3xl border-[3px] p-6 md:p-8"
						style={{ borderColor: INK, background: SURFACE, boxShadow: STICKER }}
					>
						<div
							className="text-xs font-extrabold uppercase tracking-[0.24em]"
							style={{ color: INK }}
						>
							En savoir plus
						</div>
						<ul className="mt-6 flex flex-col">
							<li>
								<ArrowLink href="/dikoi" label="Assistance Dikoi" />
							</li>
							<li style={{ borderTop: `1px solid ${DIVIDER}` }}>
								<ArrowLink href="/dikoi/confidentialite" label="Confidentialité" />
							</li>
							<li style={{ borderTop: `1px solid ${DIVIDER}` }}>
								<ArrowLink href="/dikoi/conditions" label="Conditions d'utilisation" />
							</li>
							<li style={{ borderTop: `1px solid ${DIVIDER}` }}>
								<ArrowLink href="/mentions-legales" label="Mentions légales" />
							</li>
							<li style={{ borderTop: `1px solid ${DIVIDER}` }}>
								<ArrowLink href="/" label="Retour sur kyks.io" />
							</li>
						</ul>
					</div>
				</div>

				{/* DOWNLOAD BADGES */}
				<div
					id="download"
					className="mt-24 scroll-mt-24 rounded-[32px] border-[3px] p-8 md:p-12"
					style={{ borderColor: INK, background: SURFACE, boxShadow: STICKER }}
				>
					<div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-16">
						<div>
							<div
								className="text-xs font-extrabold uppercase tracking-[0.24em]"
								style={{ color: INK }}
							>
								Télécharger
							</div>
							<h2
								className="mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.01em]"
								style={{ fontFamily: DISPLAY }}
							>
								Bientôt dans ta poche.
							</h2>
							<p className="mt-4 max-w-md text-base leading-relaxed" style={{ color: MUTED }}>
								Sur iPhone et Android, en français.
							</p>
						</div>

						<div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
							<StoreBadge kind="apple" overline="Bientôt sur" label="App Store" soon="Bientôt" />
							<StoreBadge kind="play" overline="Bientôt sur" label="Google Play" soon="Bientôt" />
						</div>
					</div>
				</div>

				<p className="mt-20 text-xs uppercase tracking-[0.24em]" style={{ color: MUTED }}>
					Design, code et direction produit : Kylian Titren pour KYKS.
				</p>
			</section>
		</div>
	);
}
