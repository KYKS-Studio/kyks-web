import { LegalSection, LegalShell } from "@/components/legal/LegalShell";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

const CONTACT_EMAIL = "hello@kyks.io";

// Clork n'existe qu'en français : la page reste en français pour les deux langues du site.
export const metadata: Metadata = {
	title: "Conditions · Clork",
	description: "Conditions d'utilisation et d'abonnement de Clork (KYKS).",
	robots: { index: false, follow: false },
};

const link = "text-accent hover:underline";
const list = "flex list-disc flex-col gap-2 pl-5";

export default async function ClorkTermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const base = locale === "fr" ? "" : `/${locale}`;

	return (
		<LegalShell
			title="Conditions d'utilisation et d'abonnement"
			subtitle="Ce qui s'applique quand vous utilisez Clork et quand vous prenez Clork Premium."
			lastUpdated="30 décembre 2026"
		>
			<LegalSection heading="Éditeur">
				<p>
					Clork est édité par <strong>KYKS</strong>, société par actions simplifiée unipersonnelle
					(SASU) au capital de 1 000 €, immatriculée au Registre du commerce et des sociétés de
					Paris sous le numéro 929 633 162, dont le siège social est situé au 14 rue Bausset, 75015
					Paris. Contact :{" "}
					<a className={link} href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>
					.
				</p>
			</LegalSection>

			<LegalSection heading="Le service">
				<p>
					Clork lit un planning de travail sur une photo, le range en calendrier et vous montre vos
					heures. La version gratuite permet de lire trois photos par semaine, et de remplir ses
					horaires à la main, à la voix ou avec un code reçu d'un collègue. L'application s'essaie
					sans créer de compte.
				</p>
			</LegalSection>

			<LegalSection heading="Vérifiez vos horaires">
				<p>
					La lecture est faite par une intelligence artificielle : elle peut se tromper. Clork vous
					montre ce qu'il a lu avant de l'enregistrer.{" "}
					<strong>Le planning affiché par votre employeur fait foi</strong>, en particulier si un
					horaire a changé depuis la photo. Les heures payées affichées sont un calcul indicatif,
					pas un bulletin de paie.
				</p>
			</LegalSection>

			<LegalSection heading="Clork Premium">
				<ul className={list}>
					<li>
						Clork Premium est un <strong>abonnement d'un an ou d'un mois</strong>. Il donne accès
						aux photos sans limite hebdomadaire, aux horaires de toute l'équipe, à l'export vers le
						calendrier, au partage par code, et à tous les thèmes et créneaux types.
					</li>
					<li>
						Le prix est celui affiché dans l'application avant l'achat, toutes taxes comprises. Il
						est débité sur votre compte Apple à la confirmation de l'achat.
					</li>
					<li>
						L'abonnement <strong>se renouvelle automatiquement</strong>, pour la même durée, sauf si
						vous l'arrêtez au moins 24 heures avant la fin de la période en cours.
					</li>
					<li>
						Vous l'arrêtez quand vous voulez dans les réglages de votre iPhone : votre nom, puis
						Abonnements. Premium reste ouvert jusqu'à la fin de la période payée.
					</li>
					<li>
						<strong>Supprimer votre compte Clork n'arrête pas l'abonnement</strong> : arrêtez-le
						d'abord chez Apple.
					</li>
					<li>
						« Restaurer mes achats », sur la page Premium, retrouve votre abonnement sur un nouveau
						téléphone utilisant le même compte Apple.
					</li>
				</ul>
			</LegalSection>

			<LegalSection heading="Rétractation et remboursement">
				<p>
					Premium s'ouvre dès l'achat, à votre demande. Le paiement, la facture et les
					remboursements sont gérés par Apple : faites votre demande sur{" "}
					<a
						className={link}
						href="https://reportaproblem.apple.com"
						rel="noreferrer"
						target="_blank"
					>
						reportaproblem.apple.com
					</a>
					. Vos droits de consommateur prévus par la loi, dont le délai légal de rétractation
					lorsqu'il s'applique, restent entiers.
				</p>
			</LegalSection>

			<LegalSection heading="Bon usage">
				<ul className={list}>
					<li>
						Un planning porte les noms et les horaires de vos collègues. Ne photographiez que des
						plannings auxquels vous avez normalement accès, et ne diffusez pas ces informations en
						dehors de l'équipe.
					</li>
					<li>
						N'essayez pas de contourner les limites du service ni d'accéder aux données d'autres
						personnes. Nous pouvons suspendre un compte qui le ferait.
					</li>
					<li>
						Une limite quotidienne de photos, bien au-delà d'un usage normal, protège le service des
						abus.
					</li>
				</ul>
			</LegalSection>

			<LegalSection heading="Responsabilité">
				<p>
					Nous faisons de notre mieux pour que Clork fonctionne bien, sans pouvoir garantir
					l'absence d'erreur ou d'interruption. Nous ne répondons pas des conséquences d'un horaire
					non vérifié, comme un retard, dans les limites permises par la loi.
				</p>
			</LegalSection>

			<LegalSection heading="Données personnelles">
				<p>
					Voir la{" "}
					<a className={link} href={`${base}/clork/confidentialite`}>
						politique de confidentialité
					</a>
					.
				</p>
			</LegalSection>

			<LegalSection heading="Changements et droit applicable">
				<p>
					Si ces conditions changent, la date en haut de la page change aussi. Elles sont soumises
					au droit français. En cas de litige, écrivez-nous d'abord à{" "}
					<a className={link} href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>{" "}
					: une solution amiable sera recherchée avant toute action ; à défaut, les tribunaux
					compétents seront ceux du ressort de Paris, sous réserve des dispositions impératives
					applicables aux consommateurs.
				</p>
			</LegalSection>
		</LegalShell>
	);
}
