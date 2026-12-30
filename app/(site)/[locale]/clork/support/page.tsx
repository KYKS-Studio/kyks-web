import { LegalSection, LegalShell } from "@/components/legal/LegalShell";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

const SUPPORT_EMAIL = "hello@kyks.io";
const LAST_UPDATED = "30 décembre 2026";

export const metadata: Metadata = {
	title: "Support · Clork",
	description: "Aide et contact pour l'application Clork (KYKS).",
	robots: { index: false, follow: false },
};

const link = "text-accent hover:underline";

function Question({ title, children }: { title: string; children: ReactNode }) {
	return (
		<div className="flex flex-col gap-2">
			<h3 className="font-sans text-base font-semibold text-text">{title}</h3>
			<p>{children}</p>
		</div>
	);
}

export default async function ClorkSupportPage({
	params,
}: { params: Promise<{ locale: Locale }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const base = locale === "fr" ? "" : `/${locale}`;

	return (
		<LegalShell
			title="Aide & support"
			subtitle="Une question, un souci, une suggestion sur Clork ? On est là."
			lastUpdated={LAST_UPDATED}
		>
			<LegalSection heading="Nous contacter">
				<p>
					Écrivez-nous à{" "}
					<a className={link} href={`mailto:${SUPPORT_EMAIL}`}>
						{SUPPORT_EMAIL}
					</a>
					. Nous répondons généralement sous 48 heures ouvrées. Décrivez votre problème le plus
					précisément possible (ce que vous faisiez, ce qui s'est passé) : une capture d'écran aide
					beaucoup.
				</p>
			</LegalSection>

			<LegalSection heading="Questions fréquentes">
				<div className="flex flex-col gap-6">
					<Question title="Comment ajouter mon planning ?">
						Touchez le bouton <strong>+</strong>, puis <strong>Prendre en photo</strong>. Prenez
						toute la feuille, bien à plat et sans reflet, puis touchez votre ligne. Clork montre ce
						qu'il a lu : vérifiez, et validez. La fois d'après, il retrouve votre nom tout seul.
					</Question>
					<Question title="Clork a mal lu mes horaires">
						Touchez l'heure à corriger avant de valider, ou plus tard dans votre semaine. Si toute
						la feuille est mal lue, reprenez la photo de plus près, avec plus de lumière.
					</Question>
					<Question title="Je n'ai pas le planning sous la main">
						Touchez le bouton <strong>+</strong> : vous pouvez dicter vos horaires, les remplir à la
						main, ou entrer le code reçu d'un collègue.
					</Question>
					<Question title="Je ne veux pas envoyer mes photos à une IA">
						Aucune photo ne part sans votre accord. Vous pouvez le retirer dans{" "}
						<strong>Profil → Confidentialité</strong>. La dictée et la saisie à la main marchent
						sans.
					</Question>
					<Question title="Que contient Clork Premium ?">
						Les photos sans limite, les horaires de toute l'équipe, l'export vers le calendrier, le
						partage par code, tous les thèmes et créneaux types. La version gratuite lit trois
						photos par semaine.
					</Question>
					<Question title="Comment arrêter mon abonnement ?">
						Dans les réglages de votre iPhone : votre nom, puis <strong>Abonnements</strong>. Ou
						dans Clork : Profil → Premium → Gérer mon abonnement. Premium reste ouvert jusqu'à la
						fin de la période payée.
					</Question>
					<Question title="J'ai changé de téléphone et Premium a disparu">
						Connectez-vous à votre compte Clork. Si besoin, ouvrez Profil → Premium et touchez{" "}
						<strong>Restaurer mes achats</strong>, avec le même compte Apple.
					</Question>
					<Question title="Comment supprimer mon compte et mes données ?">
						<strong>Profil → Compte → Supprimer mon compte</strong>. Sans compte :{" "}
						<strong>Profil → Quitter sans compte</strong>. Vos horaires et vos partages sont effacés
						pour toujours. Si vous êtes abonné, arrêtez d'abord l'abonnement : supprimer le compte
						ne l'arrête pas.
					</Question>
				</div>
			</LegalSection>

			<LegalSection heading="En savoir plus">
				<p>
					<a className={link} href={`${base}/clork/confidentialite`}>
						Politique de confidentialité
					</a>{" "}
					et{" "}
					<a className={link} href={`${base}/clork/conditions`}>
						conditions d'utilisation
					</a>
					.
				</p>
			</LegalSection>
		</LegalShell>
	);
}
