import { LegalSection, LegalShell } from "@/components/legal/LegalShell";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

const CONTACT_EMAIL = "hello@kyks.io";

// Médiateur de la consommation (obligatoire pour vendre aux particuliers) : à renseigner avant la
// mise en ligne. Source du texte : docs/legal/conditions.md du dépôt KYKS-Studio/dikoi.
const MEDIATEUR = { nom: "[à compléter]", site: "" };

// Dikoi n'existe qu'en français : la page reste en français pour les deux langues du site.
export const metadata: Metadata = {
	title: "Conditions · Dikoi",
	description: "Conditions d'utilisation et de vente de Dikoi (KYKS).",
	robots: { index: false, follow: false },
};

const link = "text-accent hover:underline";

export default async function DikoiTermsPage({
	params,
}: { params: Promise<{ locale: Locale }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const base = locale === "fr" ? "" : `/${locale}`;

	return (
		<LegalShell
			brand="Dikoi"
			title="Conditions d'utilisation et de vente"
			subtitle="Ce qui s'applique quand tu joues à Dikoi et quand tu achètes un pack."
			lastUpdated="14 décembre 2026"
		>
			<LegalSection heading="Éditeur">
				<p>
					Dikoi est édité par <strong>KYKS</strong>, société par actions simplifiée unipersonnelle
					(SASU) au capital de 1 000 €, immatriculée au Registre du commerce et des sociétés de
					Paris sous le numéro 929 633 162, dont le siège social est situé au 14 rue Bausset, 75015
					Paris. Directeur de la publication : Kylian Titren. Contact :{" "}
					<a className={link} href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>
					. Cette page est hébergée par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723,
					États-Unis.
				</p>
			</LegalSection>

			<LegalSection heading="Le jeu">
				<p>
					Dikoi est un jeu de mots en français pour iPhone et Android. L'app et une partie des cartes
					sont gratuites ; des packs de cartes supplémentaires et le Dikoi Pass sont proposés à
					l'achat.
				</p>
			</LegalSection>

			<LegalSection heading="Achats">
				<ul className="flex list-disc flex-col gap-2 pl-5">
					<li>
						Les packs (« Ciné et séries », « Chansons », « Après minuit ») et le Dikoi Pass sont des
						achats uniques, sans abonnement. Le Dikoi Pass donne accès à tous les packs actuels et à
						ceux qui seront publiés plus tard dans Dikoi.
					</li>
					<li>
						Le prix affiché dans l'app est celui de l'App Store ou de Google Play, toutes taxes
						comprises. Le paiement, la facture et les remboursements sont gérés par Apple ou Google
						selon leurs conditions.
					</li>
					<li>
						Le contenu acheté est disponible immédiatement après l'achat. En validant l'achat, tu
						demandes cette exécution immédiate et tu reconnais perdre ton droit de rétractation pour
						ce contenu numérique (article L221-28 du Code de la consommation). Tu peux toujours
						demander un remboursement à Apple ou à Google selon leurs règles.
					</li>
					<li>
						Tes achats sont liés à ton compte App Store ou Google Play : « Restaurer les achats »
						(dans Profil et réglages) les récupère sur un nouveau téléphone utilisant le même compte.
					</li>
				</ul>
			</LegalSection>

			<LegalSection heading="Pack « Après minuit »">
				<p>
					Ce pack contient de l'humour suggestif destiné aux adultes. Il est réservé aux personnes
					de 18 ans ou plus, qui le confirment avant l'achat.
				</p>
			</LegalSection>

			<LegalSection heading="Propriété">
				<p>
					Les cartes, textes, dessins, sons et le logiciel Dikoi nous appartiennent ou nous sont
					concédés. Les titres de films, de séries et de chansons cités restent la propriété de leurs
					auteurs ; ils sont utilisés comme références culturelles, sans lien avec leurs ayants
					droit. Tu peux jouer avec tes amis et partager tes scores ; tu ne peux pas copier ou
					revendre le contenu du jeu.
				</p>
			</LegalSection>

			<LegalSection heading="Responsabilité">
				<p>
					Nous faisons de notre mieux pour que Dikoi fonctionne bien, mais nous ne garantissons pas
					l'absence d'erreurs, ni que la reconnaissance vocale de ton téléphone comprenne toujours ta
					lecture (le clavier reste disponible). Joue de manière responsable, en particulier en
					soirée.
				</p>
			</LegalSection>

			<LegalSection heading="Données personnelles">
				<p>
					Voir la{" "}
					<a className={link} href={`${base}/dikoi/confidentialite`}>
						politique de confidentialité
					</a>
					.
				</p>
			</LegalSection>

			<LegalSection heading="Droit applicable">
				<p>
					Ces conditions sont soumises au droit français. En cas de litige, écris-nous d'abord à{" "}
					<a className={link} href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>
					. Tu peux ensuite recourir gratuitement à un médiateur de la consommation :{" "}
					{MEDIATEUR.site ? (
						<a className={link} href={MEDIATEUR.site} rel="noreferrer" target="_blank">
							{MEDIATEUR.nom}
						</a>
					) : (
						MEDIATEUR.nom
					)}
					. À défaut d'accord, les tribunaux français sont compétents.
				</p>
			</LegalSection>
		</LegalShell>
	);
}
