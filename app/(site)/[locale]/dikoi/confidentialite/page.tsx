import { LegalSection, LegalShell } from "@/components/legal/LegalShell";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

const CONTACT_EMAIL = "hello@kyks.io";

// Source du texte : docs/legal/confidentialite.md du dépôt KYKS-Studio/dikoi.
// Dikoi n'existe qu'en français : la page reste en français pour les deux langues du site.
export const metadata: Metadata = {
	title: "Confidentialité · Dikoi",
	description: "Politique de confidentialité de Dikoi (KYKS).",
	robots: { index: false, follow: false },
};

const link = "text-accent hover:underline";

export default async function DikoiPrivacyPage({
	params,
}: { params: Promise<{ locale: Locale }> }) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<LegalShell
			brand="Dikoi"
			title="Politique de confidentialité"
			subtitle="Pas de compte, pas de publicité, pas de suivi, et ta voix n'est jamais enregistrée."
			lastUpdated="15 décembre 2026"
		>
			<p>
				Dikoi est un jeu de mots édité par <strong>KYKS</strong>, SASU immatriculée au Registre du
				commerce et des sociétés de Paris sous le numéro 929 633 162, 14 rue Bausset, 75015 Paris («
				nous »). Cette page explique quelles données le jeu utilise, conformément au Règlement
				général sur la protection des données (RGPD).
			</p>

			<LegalSection heading="Ta voix">
				<p>
					Quand tu joues à la voix, le système de ton téléphone (la reconnaissance vocale d'Apple
					sur iPhone, le service de reconnaissance de ton téléphone sur Android) transforme ce que
					tu lis en texte. Dikoi ne reçoit que ce texte, jamais l'audio. Le texte sert à vérifier la
					carte en cours, puis il est oublié : il n'est ni gardé, ni envoyé. La reconnaissance se
					fait sur le téléphone quand il le permet ; sinon, elle est faite par Apple ou Google,
					selon leurs propres règles de confidentialité. Tu peux aussi jouer au clavier, sans micro.
				</p>
			</LegalSection>

			<LegalSection heading="Ce qui reste sur ton téléphone">
				<p>
					Ta progression (étoiles, défi du jour, série), tes réglages, la soirée en cours, la liste
					des packs débloqués et ta confirmation d'avoir 18 ans pour le pack « Après minuit » sont
					enregistrés <strong>uniquement sur ton téléphone</strong>. Nous n'y avons pas accès.
					Désinstaller l'app les efface.
				</p>
			</LegalSection>

			<LegalSection heading="Les achats">
				<p>
					Les packs se paient par l'App Store (Apple) ou Google Play, selon leurs conditions : nous
					ne voyons ni ton nom, ni ton moyen de paiement. Pour savoir quels packs tu as achetés et
					les restaurer, nous utilisons RevenueCat (RevenueCat, Inc., États-Unis), qui reçoit
					l'historique des achats de l'app et un identifiant anonyme créé par l'app, sans lien avec
					ton identité. Base légale : l'exécution du contrat (te donner les packs achetés).
					RevenueCat agit comme sous-traitant, avec des garanties pour le transfert de données hors
					de l'Union européenne (clauses contractuelles types). Durée : tant que l'achat est actif,
					puis selon les obligations légales.
				</p>
			</LegalSection>

			<LegalSection heading="Les packs exclusifs">
				<p>
					Pour afficher les packs exclusifs, l'app télécharge leur liste depuis nos serveurs,
					hébergés par Google Firebase (Google Ireland Ltd, région Europe). Pour recevoir les
					cartes d'un pack payant, l'app envoie le nom du pack et l'identifiant anonyme des
					achats ; le serveur vérifie auprès de RevenueCat que tu y as droit, puis répond. Rien
					n'est gardé : ni l'identifiant, ni le contenu de la demande. Seuls les journaux
					techniques de Google (adresse IP, heure, réponse) sont conservés, 30 jours au plus, pour
					la sécurité du service. Base légale : l'exécution du contrat.
				</p>
			</LegalSection>

			<LegalSection heading="Notifications">
				<p>
					Si tu actives le rappel du défi, la notification est programmée sur ton téléphone. Rien
					n'est envoyé par nos serveurs.
				</p>
			</LegalSection>

			<LegalSection heading="Tes droits">
				<p>
					Tu peux nous demander l'accès, la rectification ou l'effacement des données d'achat liées
					à ton identifiant anonyme, ou t'opposer à leur traitement, en écrivant à{" "}
					<a className={link} href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>
					. Tu peux aussi saisir la CNIL (
					<a className={link} href="https://www.cnil.fr" rel="noreferrer" target="_blank">
						cnil.fr
					</a>
					).
				</p>
			</LegalSection>

			<LegalSection heading="Enfants">
				<p>
					Dikoi s'adresse à un public de 13 ans et plus. Le pack « Après minuit » est réservé aux
					adultes.
				</p>
			</LegalSection>

			<LegalSection heading="Changements">
				<p>
					Si cette politique change, la nouvelle version sera publiée sur cette page avec sa date.
				</p>
			</LegalSection>
		</LegalShell>
	);
}
