import { LegalSection, LegalShell } from "@/components/legal/LegalShell";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

const CONTACT_EMAIL = "hello@kyks.io";

// Dikoi n'existe qu'en français : la page reste en français pour les deux langues du site.
export const metadata: Metadata = {
	title: "Assistance · Dikoi",
	description: "Aide et contact pour Dikoi, le jeu de mots à lire à voix haute (KYKS).",
	robots: { index: false, follow: false },
};

type Faq = { q: string; a: string };

const FAQ: Faq[] = [
	{
		q: "Dikoi ne m'entend pas.",
		a: "Vérifie que Dikoi a accès au micro (et, sur iPhone, à la reconnaissance vocale) dans les réglages du téléphone, à la page de Dikoi. Lis la carte à voix haute, de plus en plus vite : la phrase finit par sortir. Tu peux aussi toucher « Clavier » et taper la réponse.",
	},
	{
		q: "Ma voix est-elle enregistrée ?",
		a: "Non. Le système du téléphone transforme ta lecture en texte ; Dikoi ne reçoit que ce texte, s'en sert pour vérifier la carte, puis l'oublie. Rien n'est gardé ni envoyé par l'app.",
	},
	{
		q: "Je n'ai pas reçu le rappel du défi du jour.",
		a: "Dans Profil et réglages, allume « Rappel du défi à 19 h », et autorise les notifications de Dikoi dans les réglages du téléphone. Le rappel ne sonne pas les jours où le défi est déjà fait.",
	},
	{
		q: "J'ai changé de téléphone : mes packs ont disparu.",
		a: "Ouvre Profil et réglages, puis « Restaurer les achats », avec le même compte App Store ou Google Play que celui de l'achat. Ta progression, elle, reste sur l'ancien téléphone : elle n'est enregistrée nulle part ailleurs.",
	},
	{
		q: "Je veux être remboursé.",
		a: "Les paiements passent par Apple ou Google : demande le remboursement sur reportaproblem.apple.com (iPhone) ou dans l'historique de commandes de Google Play (Android). Nous n'avons pas accès à tes paiements.",
	},
	{
		q: "Pourquoi le pack « Après minuit » demande mon âge ?",
		a: "Il contient de l'humour suggestif pour adultes : il est réservé aux 18 ans et plus, et n'est jamais coché par défaut dans une soirée.",
	},
];

export default async function DikoiSupportPage({
	params,
}: { params: Promise<{ locale: Locale }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const base = locale === "fr" ? "" : `/${locale}`;

	return (
		<LegalShell
			brand="Dikoi"
			title="Assistance"
			subtitle="Une carte qui ne passe pas, un pack introuvable, une idée ? On est là."
			lastUpdated="14 décembre 2026"
		>
			<LegalSection heading="Nous contacter">
				<p>
					Pour toute question, bug ou suggestion sur Dikoi, écris-nous à{" "}
					<a className="text-accent hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
						{CONTACT_EMAIL}
					</a>
					. Nous répondons généralement sous 48 h ouvrées. Indique ton modèle de téléphone, sa
					version d'iOS ou d'Android, et la carte concernée s'il y en a une.
				</p>
			</LegalSection>

			<LegalSection heading="Questions fréquentes">
				<ul className="flex list-disc flex-col gap-3 pl-5">
					{FAQ.map((item) => (
						<li key={item.q}>
							<strong>{item.q}</strong> {item.a}
						</li>
					))}
				</ul>
			</LegalSection>

			<LegalSection heading="Pages légales">
				<p>
					<a className="text-accent hover:underline" href={`${base}/dikoi/conditions`}>
						Conditions d'utilisation et de vente
					</a>
					{" · "}
					<a className="text-accent hover:underline" href={`${base}/dikoi/confidentialite`}>
						Politique de confidentialité
					</a>
				</p>
			</LegalSection>
		</LegalShell>
	);
}
