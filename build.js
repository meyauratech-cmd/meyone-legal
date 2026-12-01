// Génère les pages légales de MEY-ONE (index, confidentialité, conditions,
// suppression des données) à partir d'un gabarit commun.
const fs = require('fs');
const path = require('path');

const EDITOR = 'Smart Creatify';
const EMAIL = 'contact@meyaura.com';
const UPDATED_FR = '1er décembre 2026';
const UPDATED_EN = 'December 1, 2026';

const pages = [
  ['index.html', 'MEY-ONE', 'Accueil · Home'],
  ['privacy.html', 'Politique de confidentialité · Privacy Policy', 'Confidentialité · Privacy'],
  ['terms.html', "Conditions d'utilisation · Terms of Service", 'Conditions · Terms'],
  ['data-deletion.html', 'Suppression des données · Data Deletion', 'Suppression · Data deletion'],
];

function layout(file, title, body) {
  const nav = pages
    .map(([f, , label]) => `<a href="${f}"${f === file ? ' class="on"' : ''}>${label}</a>`)
    .join('\n      ');
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="icon" href="icon.png">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <div class="wrap">
      <img src="icon.png" alt="MEY-ONE">
      <div>
        <h1>MEY-ONE</h1>
        <p>Logiciel de gestion d'entreprise et de réseaux sociaux · par ${EDITOR}</p>
      </div>
    </div>
  </header>
  <nav>
    <div class="wrap">
      ${nav}
    </div>
  </nav>
  <main>
    <div class="wrap">
${body}
    </div>
  </main>
  <footer>© 2026 ${EDITOR} · <a href="mailto:${EMAIL}">${EMAIL}</a></footer>
</body>
</html>
`;
}

const index = `
      <section class="card">
        <span class="lang">Français</span>
        <h2>MEY-ONE, tout votre business au même endroit</h2>
        <p>MEY-ONE est un logiciel professionnel (Windows, Android et web) édité par ${EDITOR}. Il réunit la gestion
        commerciale, la création graphique (MEY-STUDIO) et la gestion des réseaux sociaux (MEY-SOCIAL).</p>
        <p>Avec <strong>MEY-SOCIAL</strong>, une entreprise ou une agence connecte ses comptes Facebook, Instagram et TikTok,
        prépare ses publications (textes, hashtags, images, vidéos), les fait valider, les planifie dans un calendrier et
        les publie, immédiatement ou à l'heure prévue, sur les comptes qu'elle a elle-même autorisés.</p>
        <p class="muted">Contact : <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </section>
      <section class="card">
        <span class="lang">English</span>
        <h2>MEY-ONE, your whole business in one place</h2>
        <p>MEY-ONE is a professional software (Windows, Android and web) published by ${EDITOR}. It brings together
        business management, graphic design (MEY-STUDIO) and social media management (MEY-SOCIAL).</p>
        <p>With <strong>MEY-SOCIAL</strong>, a business or an agency connects its Facebook, Instagram and TikTok accounts,
        prepares posts (captions, hashtags, images, videos), gets them approved, schedules them in a calendar and publishes
        them, right away or at the planned time, only to the accounts it has authorized.</p>
        <p class="muted">Contact: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </section>`;

const privacy = `
      <section class="card">
        <span class="lang">Français</span>
        <h2>Politique de confidentialité</h2>
        <p class="muted">Dernière mise à jour : ${UPDATED_FR}</p>
        <p>Cette politique explique quelles données MEY-ONE (édité par ${EDITOR}) traite, pourquoi, et comment vous gardez
        le contrôle. Elle s'applique notamment au module MEY-SOCIAL et à la connexion de comptes TikTok, Facebook et
        Instagram.</p>

        <h3>1. Données que nous traitons</h3>
        <ul>
          <li><strong>Compte MEY-ONE</strong> : nom, adresse e-mail, entreprise et rôle dans l'espace de travail.</li>
          <li><strong>Comptes de réseaux sociaux connectés</strong> : identifiant du compte, nom affiché, photo de profil et
          jetons d'accès délivrés par TikTok ou Meta après votre autorisation.</li>
          <li><strong>Contenus</strong> : textes, hashtags, images et vidéos que vous préparez, leurs dates de publication
          et le résultat de la publication (lien, statut, éventuelle erreur).</li>
        </ul>
        <p>Nous ne lisons pas vos messages privés, nous ne collectons pas vos abonnés et nous ne publions jamais sans votre
        action ou votre planification.</p>

        <h3>2. Utilisation</h3>
        <ul>
          <li>Afficher les comptes que vous avez connectés.</li>
          <li>Publier, à votre demande, les contenus que vous avez préparés, immédiatement ou à l'heure planifiée.</li>
          <li>Vous montrer l'état de chaque publication.</li>
        </ul>
        <p>Vos données ne sont ni vendues, ni louées, ni utilisées à des fins publicitaires.</p>

        <h3>3. Partage</h3>
        <p>Les contenus sont envoyés uniquement à la plateforme que vous avez choisie (TikTok, Facebook ou Instagram), via
        leurs API officielles. Les données sont hébergées chez notre prestataire d'infrastructure Supabase. Aucun autre
        tiers n'y a accès.</p>

        <h3>4. Conservation et sécurité</h3>
        <p>Les jetons d'accès sont stockés côté serveur, ne sont jamais affichés dans l'application et sont supprimés dès
        que vous déconnectez le compte. Les contenus sont conservés tant que vous les gardez dans MEY-ONE. Les accès sont
        protégés par authentification et par des règles d'accès par espace de travail.</p>

        <h3>5. Vos droits</h3>
        <p>Vous pouvez à tout moment déconnecter un compte, supprimer vos contenus, ou demander l'accès, la correction ou
        la suppression de vos données. Voir <a href="data-deletion.html">Suppression des données</a>. Vous pouvez aussi
        retirer l'accès de MEY-ONE depuis les réglages de TikTok ou de Facebook.</p>

        <h3>6. Mineurs</h3>
        <p>MEY-ONE est un outil professionnel destiné aux personnes majeures.</p>

        <h3>7. Contact</h3>
        <p>${EDITOR} · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </section>

      <section class="card">
        <span class="lang">English</span>
        <h2>Privacy Policy</h2>
        <p class="muted">Last updated: ${UPDATED_EN}</p>
        <p>This policy explains what data MEY-ONE (published by ${EDITOR}) processes, why, and how you stay in control. It
        applies in particular to the MEY-SOCIAL module and to connecting TikTok, Facebook and Instagram accounts.</p>

        <h3>1. Data we process</h3>
        <ul>
          <li><strong>MEY-ONE account</strong>: name, email address, company and role in the workspace.</li>
          <li><strong>Connected social accounts</strong>: account ID, display name, profile picture and the access tokens
          issued by TikTok or Meta after you authorize MEY-ONE.</li>
          <li><strong>Content</strong>: captions, hashtags, images and videos you prepare, their publishing dates and the
          publishing result (link, status, error if any).</li>
        </ul>
        <p>We do not read your private messages, we do not collect your followers, and we never post without your action
        or your schedule.</p>

        <h3>2. How we use it</h3>
        <ul>
          <li>Show the accounts you have connected.</li>
          <li>Publish, at your request, the content you prepared, right away or at the scheduled time.</li>
          <li>Show you the status of each post.</li>
        </ul>
        <p>Your data is never sold, rented or used for advertising.</p>

        <h3>3. Sharing</h3>
        <p>Content is sent only to the platform you choose (TikTok, Facebook or Instagram) through their official APIs.
        Data is hosted by our infrastructure provider Supabase. No other third party has access to it.</p>

        <h3>4. Retention and security</h3>
        <p>Access tokens are stored server-side, never shown in the app, and deleted as soon as you disconnect the account.
        Content is kept as long as you keep it in MEY-ONE. Access is protected by authentication and per-workspace access
        rules.</p>

        <h3>5. Your rights</h3>
        <p>You can disconnect an account, delete your content, or request access to, correction or deletion of your data at
        any time. See <a href="data-deletion.html">Data Deletion</a>. You can also revoke MEY-ONE's access from your TikTok
        or Facebook settings.</p>

        <h3>6. Minors</h3>
        <p>MEY-ONE is a professional tool intended for adults.</p>

        <h3>7. Contact</h3>
        <p>${EDITOR} · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </section>`;

const terms = `
      <section class="card">
        <span class="lang">Français</span>
        <h2>Conditions d'utilisation</h2>
        <p class="muted">Dernière mise à jour : ${UPDATED_FR}</p>
        <h3>1. Objet</h3>
        <p>Ces conditions encadrent l'utilisation de MEY-ONE, logiciel édité par ${EDITOR}, y compris le module MEY-SOCIAL
        de gestion et de publication sur les réseaux sociaux.</p>
        <h3>2. Compte et accès</h3>
        <p>Vous êtes responsable de vos identifiants et des actions réalisées depuis votre espace de travail. Vous ne
        connectez que des comptes de réseaux sociaux que vous possédez ou que vous êtes autorisé à gérer.</p>
        <h3>3. Contenus</h3>
        <p>Vous restez propriétaire de vos contenus et seul responsable de ce que vous publiez. Vous vous engagez à
        respecter la loi, les droits des tiers (droits d'auteur, image, musique) ainsi que les règles de chaque plateforme,
        notamment les Conditions d'utilisation et les Règles communautaires de TikTok et de Meta.</p>
        <h3>4. Publication via les plateformes</h3>
        <p>MEY-ONE publie uniquement à votre demande ou selon votre planification, grâce aux API officielles des
        plateformes. La disponibilité de ces API, leurs délais de traitement et leurs décisions de modération ne dépendent
        pas de ${EDITOR}.</p>
        <h3>5. Disponibilité et responsabilité</h3>
        <p>Nous faisons le nécessaire pour assurer un service fiable, sans garantir une disponibilité ininterrompue.
        ${EDITOR} ne saurait être tenu responsable des pertes indirectes ou des contenus publiés par les utilisateurs.</p>
        <h3>6. Résiliation</h3>
        <p>Vous pouvez cesser d'utiliser MEY-ONE et déconnecter vos comptes à tout moment. Nous pouvons suspendre un accès
        en cas d'usage abusif ou illégal.</p>
        <h3>7. Données personnelles</h3>
        <p>Voir notre <a href="privacy.html">Politique de confidentialité</a>.</p>
        <h3>8. Contact</h3>
        <p>${EDITOR} · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </section>

      <section class="card">
        <span class="lang">English</span>
        <h2>Terms of Service</h2>
        <p class="muted">Last updated: ${UPDATED_EN}</p>
        <h3>1. Purpose</h3>
        <p>These terms govern the use of MEY-ONE, software published by ${EDITOR}, including the MEY-SOCIAL module for
        social media management and publishing.</p>
        <h3>2. Account and access</h3>
        <p>You are responsible for your credentials and for actions taken from your workspace. You only connect social
        accounts that you own or are authorized to manage.</p>
        <h3>3. Content</h3>
        <p>You keep ownership of your content and are solely responsible for what you publish. You agree to comply with the
        law, third-party rights (copyright, image, music) and each platform's rules, including TikTok's and Meta's Terms of
        Service and Community Guidelines.</p>
        <h3>4. Publishing through platforms</h3>
        <p>MEY-ONE publishes only at your request or according to your schedule, using the platforms' official APIs. The
        availability of these APIs, their processing times and their moderation decisions are outside ${EDITOR}'s control.</p>
        <h3>5. Availability and liability</h3>
        <p>We do our best to provide a reliable service but do not guarantee uninterrupted availability. ${EDITOR} is not
        liable for indirect losses or for content published by users.</p>
        <h3>6. Termination</h3>
        <p>You may stop using MEY-ONE and disconnect your accounts at any time. We may suspend access in case of abusive or
        illegal use.</p>
        <h3>7. Personal data</h3>
        <p>See our <a href="privacy.html">Privacy Policy</a>.</p>
        <h3>8. Contact</h3>
        <p>${EDITOR} · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </section>`;

const deletion = `
      <section class="card">
        <span class="lang">Français</span>
        <h2>Suppression de vos données</h2>
        <p>Vous pouvez supprimer vos données de MEY-ONE à tout moment :</p>
        <ul>
          <li><strong>Dans MEY-ONE</strong> : MEY-SOCIAL › Comptes &amp; marques › menu du compte › « Déconnecter ». Les
          jetons d'accès de ce compte sont supprimés immédiatement. Vous pouvez aussi supprimer vos publications et vos
          médias depuis l'application.</li>
          <li><strong>Depuis TikTok</strong> : Paramètres et confidentialité › Sécurité › Applications autorisées ›
          MEY-ONE › Supprimer l'accès.</li>
          <li><strong>Depuis Facebook</strong> : Paramètres › Applications et sites web › MEY-ONE › Supprimer.</li>
          <li><strong>Par e-mail</strong> : écrivez à <a href="mailto:${EMAIL}?subject=Suppression%20de%20donn%C3%A9es%20MEY-ONE">${EMAIL}</a>
          avec l'objet « Suppression de données MEY-ONE » et le nom du compte concerné. Nous supprimons toutes les données
          associées sous 30 jours et vous le confirmons par e-mail.</li>
        </ul>
      </section>
      <section class="card">
        <span class="lang">English</span>
        <h2>Deleting your data</h2>
        <p>You can delete your data from MEY-ONE at any time:</p>
        <ul>
          <li><strong>In MEY-ONE</strong>: MEY-SOCIAL › Accounts &amp; brands › account menu › "Disconnect". The account's
          access tokens are deleted immediately. You can also delete your posts and media from the app.</li>
          <li><strong>From TikTok</strong>: Settings and privacy › Security › Authorized apps › MEY-ONE › Remove access.</li>
          <li><strong>From Facebook</strong>: Settings › Apps and websites › MEY-ONE › Remove.</li>
          <li><strong>By email</strong>: write to <a href="mailto:${EMAIL}?subject=MEY-ONE%20data%20deletion">${EMAIL}</a>
          with the subject "MEY-ONE data deletion" and the name of the account. We delete all associated data within 30
          days and confirm by email.</li>
        </ul>
      </section>`;

const bodies = { 'index.html': index, 'privacy.html': privacy, 'terms.html': terms, 'data-deletion.html': deletion };
for (const [file, title] of pages) {
  fs.writeFileSync(path.join(__dirname, file), layout(file, title, bodies[file]));
}
fs.writeFileSync(path.join(__dirname, '.nojekyll'), '');
console.log('ok');
