import { LegalSection, LegalShell } from "@/components/legal/LegalShell";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

const CONTACT_EMAIL = "hello@kyks.io";
const LAST_UPDATED = "30 décembre 2026";

// À tenir à jour avec l'app (KYKS-Studio/clork-app) : l'écran d'accord avant la première photo,
// Profil → Confidentialité, et la fiche « Confidentialité de l'app » d'App Store Connect.
export const metadata: Metadata = {
	title: "Confidentialité · Clork",
	description: "Politique de confidentialité de l'application Clork (KYKS).",
	robots: { index: false, follow: false },
};

const link = "text-accent hover:underline";
const list = "flex list-disc flex-col gap-2 pl-5";

export default async function ClorkPrivacyPage({
	params,
}: { params: Promise<{ locale: Locale }> }) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<LegalShell
			title="Politique de confidentialité"
			subtitle="Ce que Clork fait de vos données, et ce qu'il n'en fait pas."
			lastUpdated={LAST_UPDATED}
		>
			<p>
				Clork est une application mobile éditée par <strong>KYKS</strong> qui transforme la photo
				d'un planning papier en calendrier personnel. Cette page explique quelles données nous
				traitons, pourquoi, et quels sont vos droits, conformément au Règlement général sur la
				protection des données (RGPD). Clork n'affiche aucune publicité, ne vend aucune donnée et ne
				vous suit pas d'une application à l'autre.
			</p>

			<LegalSection heading="1. Responsable du traitement">
				<p>
					Le responsable du traitement est <strong>KYKS</strong>, société par actions simplifiée
					unipersonnelle (SASU), immatriculée au Registre du commerce et des sociétés de Paris sous
					le numéro 929 633 162, dont le siège social est situé au 14 rue Bausset, 75015 Paris. Pour
					toute question relative à vos données, contactez-nous à{" "}
					<a className={link} href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>
					.
				</p>
			</LegalSection>

			<LegalSection heading="2. Données que nous traitons">
				<ul className={list}>
					<li>
						<strong>Compte</strong> : adresse e-mail, prénom ou pseudonyme, mot de passe (haché,
						jamais lisible). Clork s'essaie aussi sans compte : nous n'avons alors qu'un identifiant
						au hasard.
					</li>
					<li>
						<strong>Plannings</strong> : vos horaires de travail, pauses, congés et absences,
						saisis, dictés, reçus d'un collègue ou de votre magasin, ou lus sur une photo.
					</li>
					<li>
						<strong>Photos de planning</strong> que vous choisissez de faire lire (voir la section
						3).
					</li>
					<li>
						<strong>Préférences</strong> : thème, créneaux types, réglages de pause et de rappels.
					</li>
					<li>
						<strong>Abonnement</strong> : si vous ouvrez la page Premium, l'identifiant de votre
						compte et l'état de vos achats. Vos coordonnées bancaires restent chez Apple, nous ne
						les voyons jamais.
					</li>
					<li>
						<strong>Données techniques</strong> : jeton de notification (si vous les activez), et
						rapports d'erreur contenant l'écran, la version de l'application et le modèle du
						téléphone. Nous en retirons les noms, horaires, e-mails et codes.
					</li>
				</ul>
				<p>
					Ces données servent à vous fournir le service (exécution du contrat). La lecture des
					photos par une intelligence artificielle et les notifications reposent sur votre
					consentement ; les rapports d'erreur, sur notre intérêt légitime à réparer l'application.
				</p>
			</LegalSection>

			<LegalSection heading="3. Photos lues par une intelligence artificielle">
				<p>
					Pour trouver vos horaires, Clork envoie la photo à <strong>Anthropic</strong>, une
					entreprise d'intelligence artificielle américaine.{" "}
					<strong>Aucune photo ne part sans votre accord</strong>, demandé dans l'application avant
					la première. Vous pouvez le retirer à tout moment dans{" "}
					<strong>Profil → Confidentialité</strong> : vous continuez alors à dicter vos horaires ou
					à les remplir à la main.
				</p>
				<ul className={list}>
					<li>
						<strong>Chez Clork</strong>, la photo n'est jamais enregistrée sur notre serveur, et
						l'application efface sa copie du téléphone après la lecture. L'original reste dans vos
						photos si vous l'y avez choisi. Nous gardons ce qui a été lu : les horaires, et les noms
						affichés sur le planning.
					</li>
					<li>
						<strong>Chez Anthropic</strong>, la photo et la réponse sont supprimées sous 30 jours.
						Elles peuvent être gardées jusqu'à deux ans si leurs contrôles y repèrent un usage
						abusif. Elles ne servent pas à entraîner leurs modèles.
					</li>
				</ul>
				<p>
					Un planning de magasin contient généralement les horaires et les noms{" "}
					<strong>d'autres personnes que vous</strong>. N'utilisez ces informations que pour ce à
					quoi elles servent : connaître vos horaires et ceux de votre équipe. Si votre nom apparaît
					dans Clork et que vous souhaitez qu'il en soit retiré, écrivez-nous.
				</p>
			</LegalSection>

			<LegalSection heading="4. Dictée, calendrier et widgets">
				<ul className={list}>
					<li>
						<strong>Dictée</strong> : la voix est transformée en texte par Apple, sur le téléphone
						quand il le permet, sinon sur les serveurs d'Apple. Clork ne garde pas le son.
					</li>
					<li>
						<strong>Calendrier</strong> : si vous exportez une semaine, Clork ajoute vos horaires au
						calendrier de votre téléphone. Rien de ce calendrier ne nous est envoyé.
					</li>
					<li>
						<strong>Widgets et rappels</strong> : ils fonctionnent sur votre téléphone, à partir de
						vos horaires.
					</li>
				</ul>
			</LegalSection>

			<LegalSection heading="5. Qui nous aide à faire marcher Clork">
				<p>Nous ne faisons appel qu'aux prestataires nécessaires :</p>
				<ul className={list}>
					<li>
						<strong>Railway</strong> (États-Unis) : hébergement du serveur, de la base de données et
						des comptes.
					</li>
					<li>
						<strong>Anthropic</strong> (États-Unis) : lecture des photos, avec votre accord.
					</li>
					<li>
						<strong>Brevo</strong> (France) : envoi des e-mails, comme le code de confirmation.
					</li>
					<li>
						<strong>Sentry</strong> (États-Unis, données gardées dans l'Union européenne) : rapports
						d'erreur.
					</li>
					<li>
						<strong>RevenueCat</strong> (États-Unis) : suivi des abonnements, seulement si vous
						ouvrez la page Premium.
					</li>
					<li>
						<strong>Apple</strong> et <strong>Expo</strong> (États-Unis) : paiement des abonnements
						et envoi des notifications.
					</li>
				</ul>
				<p>
					Les transferts vers les États-Unis sont encadrés par les clauses contractuelles types de
					la Commission européenne (article 46 du RGPD) ou par le cadre de protection des données
					entre l'Union européenne et les États-Unis.
				</p>
			</LegalSection>

			<LegalSection heading="6. Durée de conservation">
				<ul className={list}>
					<li>Vos horaires et votre compte : tant que votre compte existe.</li>
					<li>
						Compte supprimé, ou « Quitter sans compte » : horaires, lectures et partages sont
						effacés de notre base aussitôt.
					</li>
					<li>Les factures des abonnements sont conservées par Apple selon ses propres règles.</li>
				</ul>
			</LegalSection>

			<LegalSection heading="7. Sécurité">
				<p>
					Les échanges sont chiffrés (HTTPS). La base de données cloisonne chaque compte : vous
					n'accédez qu'à vos données et à celles qu'on a choisi de partager avec vous.
				</p>
			</LegalSection>

			<LegalSection heading="8. Vos droits">
				<ul className={list}>
					<li>Accès, rectification, effacement et portabilité de vos données.</li>
					<li>Limitation du traitement et opposition.</li>
					<li>
						Retrait de votre accord pour la lecture des photos : Profil → Confidentialité → Lecture
						des photos.
					</li>
					<li>
						Suppression de votre compte et de toutes vos données : Profil → Compte → Supprimer mon
						compte. Sans compte : Profil → Quitter sans compte.
					</li>
				</ul>
				<p>
					Pour exercer ces droits, écrivez-nous à{" "}
					<a className={link} href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>
					. Vous pouvez également introduire une réclamation auprès de la CNIL (
					<a className={link} href="https://www.cnil.fr" rel="noreferrer" target="_blank">
						cnil.fr
					</a>
					).
				</p>
			</LegalSection>
		</LegalShell>
	);
}
