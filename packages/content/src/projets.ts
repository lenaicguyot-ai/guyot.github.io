import type { Projet } from './types';

const AFAIRE = '[À REMPLIR]';

export const projets: Projet[] = [
  {
    slug: 'e5-intune',
    categorie: 'e5',
    code: 'E5',
    badge: 'E5 · En entreprise · WAAT',
    titre: 'Automatisation Intune',
    meta: 'Réalisé en entreprise · Intune · PowerShell',
    resume: 'Réalisé en entreprise chez WAAT : déploiement via Intune d’un script de nettoyage des dossiers temporaires sur le parc.',
    lead: 'Projet réalisé en entreprise, pendant mon alternance chez WAAT, sur le parc réel des collaborateurs.',
    contexte: [
      'Je devais vider régulièrement les fichiers inutiles des postes avec l’outil de nettoyage de disque de Windows (Cleanmgr).',
      'J’ai d’abord essayé de lancer Cleanmgr automatiquement.',
    ],
    besoins: [],
    etapes: [
      {
        titre: 'Premier script',
        texte: 'J’ai d’abord créé un script qui lançait la commande Cleanmgr automatiquement, en vain.',
      },
      {
        titre: 'Cibler directement les dossiers',
        texte: 'J’ai donc ciblé directement les dossiers à vider dans le script.',
      },
      {
        titre: 'Exécution automatique via Intune',
        texte: 'Le script est déployé via Intune, qui l’exécute automatiquement toutes les semaines.',
      },
      {
        titre: 'Tests et déploiement',
        texte:
          'Je l’ai testé en local sur mon PC, puis en POC sur quelques postes. Après vérification et validation, je l’ai déployé à l’ensemble des collaborateurs de l’entreprise.',
      },
    ],
    outils: ['Intune', 'Claude', 'PowerShell'],
    resultat: 'Moins de demandes au support et des disques allégés.',
    competences: [
      {
        titre: 'Mettre à disposition un service',
        texte:
          'Déploiement automatisé via Intune d’un script de nettoyage sur tout le parc, testé en local puis en POC avant la mise en production pour tous les collaborateurs.',
      },
    ],
    documents: [],
  },
  {
    slug: 'e6-reseau',
    categorie: 'e6',
    code: 'E6',
    badge: 'E6 · Fiche de situation 1',
    titre: 'Réseau',
    meta: 'Fiche de situation 1',
    resume: `${AFAIRE} Contexte, besoin, solution, outils, résultat.`,
    contexte: [`${AFAIRE} Entreprise, environnement, problème rencontré.`],
    besoins: [`${AFAIRE} Besoin et cahier des charges.`],
    etapes: [],
    noteEtapes: `${AFAIRE} Étapes, schéma, captures d'écran, configurations.`,
    outils: [],
    resultat: `${AFAIRE} Résultat obtenu.`,
    competences: [],
    documents: [{ label: '[À REMPLIR : documentation PDF]' }],
  },
  {
    slug: 'e6-systeme',
    categorie: 'e6',
    code: 'E6',
    badge: 'E6 · Fiche de situation 2 · À l’école',
    titre: 'Système',
    meta: 'Réalisé à l’école · Fiche de situation 2',
    resume: `Réalisé à l’école (H3 Hitema). ${AFAIRE} Contexte, besoin, solution, outils, résultat.`,
    lead: 'Projet réalisé à l’école, à H3 Hitema.',
    contexte: [`${AFAIRE} Entreprise, environnement, problème rencontré.`],
    besoins: [`${AFAIRE} Besoin et cahier des charges.`],
    etapes: [],
    noteEtapes: `${AFAIRE} Étapes, schéma, captures d'écran, configurations.`,
    outils: [],
    resultat: `${AFAIRE} Résultat obtenu.`,
    competences: [],
    documents: [{ label: '[À REMPLIR : documentation PDF]' }],
  },
  {
    slug: 'atelier-glpi',
    categorie: 'atelier',
    code: 'AP',
    badge: 'Atelier pro · À l’école',
    titre: 'Serveur GLPI complet',
    meta: 'École · GLPI · MariaDB · PHP · Webmin · Agent GLPI',
    resume:
      'Installation et configuration d’un serveur GLPI sur Debian (pile LAMP), administré avec Webmin, avec le ticketing configuré et l’inventaire automatique des postes par l’agent GLPI.',
    lead: 'Projet réalisé à l’école : mise en place d’un serveur de gestion de parc et de helpdesk sur Debian, avec une pile LAMP (Linux, Apache, MariaDB, PHP), une administration web via Webmin, un ticketing prêt à l’emploi et l’inventaire automatique des postes.',
    contexte: [
      "Dans le cadre de l'atelier professionnel du BTS SIO option SISR à H3 Hitema, l'objectif était de déployer un serveur de gestion de parc informatique. GLPI (Gestionnaire Libre de Parc Informatique) est un logiciel libre utilisé en entreprise pour inventorier le matériel et les logiciels et pour gérer les demandes d'assistance (tickets).",
      "C'est aussi l'outil que j'utilise en alternance chez WAAT pour traiter les demandes : ce projet m'a permis de comprendre son fonctionnement côté serveur.",
    ],
    besoins: [
      'Serveur Debian',
      'Pile LAMP',
      'Base de données dédiée',
      'Administration web (Webmin)',
      'Accès par navigateur',
      'Ticketing opérationnel',
      'Inventaire automatique des postes',
      'Comptes par défaut sécurisés',
    ],
    contraintes: 'Utiliser uniquement des logiciels libres et documenter chaque étape pour pouvoir refaire l’installation.',
    etapes: [
      {
        titre: 'Préparer le serveur Debian',
        texte: 'Mise à jour du système et adresse IP fixe. [À REMPLIR : version de Debian, IP du serveur]',
        code: 'apt update && apt upgrade -y',
      },
      {
        titre: 'Installer Webmin',
        texte:
          'Webmin est une interface web d’administration du serveur : services, utilisateurs, paquets et journaux se gèrent depuis un navigateur. Ajout du dépôt officiel, installation, puis accès sur le port 10000 en HTTPS.',
        code:
          'curl -o setup-repos.sh https://raw.githubusercontent.com/webmin/webmin/master/setup-repos.sh\nsh setup-repos.sh\napt install webmin --install-recommends -y\n\n# Accès : https://<IP-du-serveur>:10000',
      },
      {
        titre: 'Installer Apache',
        texte:
          'Apache est le serveur web : c’est lui qui répond aux navigateurs et leur envoie les pages de GLPI. Pour vérifier, j’ouvre l’adresse du serveur dans un navigateur : la page par défaut d’Apache sous Debian doit apparaître.',
        code: 'apt install apache2 -y\nsystemctl status apache2',
      },
      {
        titre: 'Nommer le serveur',
        texte:
          'Je donne au serveur un nom complet (FQDN) dans /etc/hostname, je l’associe à son adresse dans /etc/hosts, puis je le déclare à Apache avec un petit fichier de configuration pour éviter l’avertissement « could not reliably determine the server’s FQDN ». [À REMPLIR : nom de ton serveur]',
        code:
          'echo <nom-du-serveur> > /etc/hostname\nnano /etc/hosts\necho "ServerName <nom-du-serveur>" > /etc/apache2/conf-available/fqdn.conf\na2enconf fqdn',
      },
      {
        titre: 'Installer et sécuriser MariaDB',
        texte:
          'MariaDB est la base de données de GLPI (compatible MySQL). Le script de sécurisation protège le compte root de la base, supprime les comptes anonymes et la base de test, puis recharge les droits.',
        code: 'apt install mariadb-server -y\nmariadb-secure-installation',
      },
      {
        titre: 'Créer la base de données de GLPI',
        texte:
          'Je crée une base et un utilisateur réservés à GLPI, qui n’a des droits que sur cette base : si son mot de passe était découvert, seules les données de GLPI seraient touchées.',
        code:
          "mariadb -u root -p\nCREATE DATABASE glpi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\nCREATE USER 'glpi'@'localhost' IDENTIFIED BY 'MotDePasseFort';\nGRANT ALL PRIVILEGES ON glpi.* TO 'glpi'@'localhost';\nFLUSH PRIVILEGES;\nEXIT;",
      },
      {
        titre: 'Installer PHP et ses extensions',
        texte:
          'PHP exécute le code de GLPI. J’installe PHP, le module qui le relie à Apache et les extensions demandées par GLPI, puis je redémarre Apache et MariaDB.',
        code:
          'apt install php libapache2-mod-php php-mysql php-ldap php-mbstring php-curl \\\n  php-gd php-xml php-intl php-bcmath php-bz2 php-zip php-apcu -y\nsystemctl restart apache2 mariadb',
      },
      {
        titre: 'Télécharger et placer GLPI',
        texte:
          'Je récupère l’archive officielle de GLPI sur GitHub, je l’extrais dans /var/www/, puis je donne les fichiers à www-data, l’utilisateur avec lequel Apache tourne. [À REMPLIR : version de GLPI]',
        code:
          'wget https://github.com/glpi-project/glpi/releases/download/<version>/glpi-<version>.tgz\ntar -xzf glpi-<version>.tgz -C /var/www/\nchown -R www-data:www-data /var/www/glpi\nchmod -R 755 /var/www/glpi',
      },
      {
        titre: 'Créer le site GLPI dans Apache',
        texte:
          'Le fichier glpi.conf indique à Apache que le site se trouve dans /var/www/glpi/public. J’active ce site à la place du site par défaut, j’active le module de réécriture d’URL, puis je redémarre Apache.',
        code:
          'nano /etc/apache2/sites-available/glpi.conf\n\n<VirtualHost *:80>\n  ServerName <nom-du-serveur>\n  DocumentRoot /var/www/glpi/public\n  <Directory /var/www/glpi/public>\n    Require all granted\n    RewriteEngine On\n    RewriteCond %{REQUEST_FILENAME} !-f\n    RewriteRule ^(.*)$ index.php [QSA,L]\n  </Directory>\n</VirtualHost>\n\na2dissite 000-default.conf\na2ensite glpi.conf\na2enmod rewrite\nsystemctl restart apache2',
      },
      {
        titre: 'Lancer l’assistant d’installation',
        texte:
          'Dans le navigateur, GLPI propose de choisir la langue, puis vérifie le serveur. S’il manque des extensions PHP, je les installe et je redémarre Apache jusqu’à ce que tous les contrôles soient au vert. Je renseigne ensuite la connexion à la base (serveur localhost, utilisateur glpi) et GLPI crée ses tables.',
      },
      {
        titre: 'Se connecter et sécuriser',
        texte:
          'Je me connecte avec le compte administrateur par défaut et j’arrive sur le tableau de bord. Je change ensuite les mots de passe des quatre comptes créés par défaut (glpi, tech, normal, post-only) et je supprime le fichier d’installation.',
        code: 'rm /var/www/glpi/install/install.php',
      },
      {
        titre: 'Créer les utilisateurs et les profils',
        texte:
          'Je crée des comptes de test avec des profils différents pour vérifier qui peut faire quoi : Super-Admin (tous les droits), Technicien (traite les tickets), Self-Service (crée et suit ses propres tickets) et Observateur (suit un ticket sans pouvoir agir). [À REMPLIR : noms de tes comptes de test]',
      },
      {
        titre: 'Tester un ticket de bout en bout',
        texte:
          'En changeant de compte à chaque étape : l’utilisateur Self-Service ouvre un ticket et ajoute un observateur, le technicien le prend en charge et propose une solution en demandant une validation, puis l’utilisateur valide la solution et le ticket passe en « Résolu ». Chaque compte ne voit que ce que son profil autorise.',
      },
      {
        titre: 'Activer l’inventaire dans GLPI',
        texte:
          'Depuis GLPI 10, l’inventaire est intégré : dans Administration › Inventaire, j’active l’inventaire et j’enregistre. GLPI peut alors recevoir les fiches envoyées par les ordinateurs sur l’adresse /front/inventory.php.',
      },
      {
        titre: 'Installer l’agent GLPI sur un poste',
        texte:
          'L’agent GLPI est un petit programme installé sur l’ordinateur à inventorier. Sous Linux, je télécharge l’installeur depuis le dépôt officiel de l’agent sur GitHub, je le rends exécutable et je le lance. [À REMPLIR : version de l’agent, poste inventorié]',
        code: 'chmod +x glpi-agent-<version>-linux-installer.pl\n./glpi-agent-<version>-linux-installer.pl',
      },
      {
        titre: 'Indiquer le serveur à l’agent',
        texte:
          'Dans le fichier de configuration de l’agent, j’indique l’adresse du serveur GLPI pour qu’il sache où envoyer l’inventaire. Je redémarre le service, puis je lance l’agent une première fois à la main pour forcer l’envoi.',
        code:
          'nano /etc/glpi-agent/conf.d/00-install.cfg\nserver = http://<nom-du-serveur>/front/inventory.php\n\nsystemctl restart glpi-agent\nglpi-agent',
      },
      {
        titre: 'Vérifier le poste dans le parc',
        texte:
          'Dans GLPI, menu Parc › Ordinateurs : le poste apparaît avec sa fiche remplie automatiquement (système, processeur, mémoire, disques, logiciels installés). Plus besoin de saisir les postes à la main.',
      },
    ],
    noteEtapes: '[À REMPLIR : captures de Webmin, de l’assistant GLPI et d’un ticket de test et du poste inventorié]',
    outils: ['Debian', 'Apache', 'MariaDB', 'PHP', 'GLPI', 'Webmin', 'Agent GLPI', 'Ligne de commande'],
    resultat:
      'GLPI est accessible depuis un navigateur, le serveur s’administre via Webmin le ticketing permet de créer, attribuer et suivre les demandes d’assistance, et les postes remontent automatiquement dans le parc grâce à l’agent GLPI.',
    competences: [
      {
        titre: 'Gérer le patrimoine informatique',
        texte: 'Recensement automatique des ressources numériques avec l’agent GLPI. Habilitations : comptes et profils GLPI.',
      },
      {
        titre: 'Répondre aux demandes d’assistance',
        texte: 'Configuration du ticketing GLPI pour collecter, suivre et orienter les demandes des utilisateurs.',
      },
      {
        titre: 'Mettre à disposition un service',
        texte: 'Déploiement d’un service web complet (serveur, base de données, application) et tests de fonctionnement.',
      },
    ],
    documents: [{ label: '[À REMPLIR : procédure d’installation en PDF]' }],
  },
  {
    slug: 'atelier-vm-debian',
    categorie: 'atelier',
    code: 'AP',
    badge: 'Atelier pro · À l’école',
    titre: 'Création d’une VM Debian',
    meta: 'École · VMware · Debian 13 · NAT',
    resume:
      'Création d’une machine virtuelle sous VMware et installation de Debian 13 (Linux) en mode serveur, en réseau NAT : réseau, mises à jour, accès SSH et sauvegarde par snapshot.',
    lead: 'Projet réalisé à l’école : préparer un serveur Linux Debian virtualisé, prêt à accueillir des services (GLPI, DNS, DHCP…).',
    contexte: [
      'Dans le cadre du BTS SIO option SISR à H3 Hitema, la plupart des ateliers demandent un serveur Linux. Plutôt que d’utiliser une machine physique, on crée une machine virtuelle (VM) : plusieurs serveurs peuvent tourner sur le même ordinateur, et on peut revenir en arrière en cas d’erreur.',
      'Debian est une distribution Linux libre, stable et très utilisée pour les serveurs. Elle sert de base à mes autres projets, comme le serveur GLPI.',
    ],
    besoins: [
      'Hyperviseur VMware',
      'Image ISO de Debian 13',
      'VM sans interface graphique',
      'Réseau NAT',
      'Adresse IP fixe',
      'Accès à distance en SSH',
      'Snapshot de sauvegarde',
    ],
    contraintes: 'Logiciels libres pour le système, ressources limitées par l’ordinateur hôte, chaque étape documentée.',
    etapes: [
      {
        titre: 'Télécharger l’image de Debian',
        texte:
          'Téléchargement de l’image ISO « netinst » de Debian 13 (Trixie) sur le site officiel debian.org : une petite image qui récupère les paquets à jour pendant l’installation.',
      },
      {
        titre: 'Créer la machine virtuelle',
        texte:
          'Dans VMware : nouvelle machine virtuelle, choix de l’ISO, système invité « Debian 64 bits », puis allocation des ressources : processeur, mémoire vive et disque dur virtuel. [À REMPLIR : version de VMware, nombre de CPU, RAM, taille du disque]',
      },
      {
        titre: 'Configurer la carte réseau',
        texte:
          'Carte réseau en mode NAT : la VM est placée dans un réseau virtuel privé créé par VMware (VMnet8) et accède à Internet en passant par l’ordinateur hôte, qui traduit ses adresses. La VM est ainsi isolée du réseau de l’école tout en pouvant télécharger ses mises à jour, et l’ordinateur hôte peut la joindre directement.',
      },
      {
        titre: 'Lancer l’installateur',
        texte:
          'La VM démarre sur l’ISO et affiche le menu de Debian. Je choisis l’installation graphique, plus simple à suivre, puis la langue (français), le pays (France, pour le fuseau horaire et le format des dates) et le clavier (AZERTY français, sinon les mots de passe tapés ensuite ne seraient pas les bons).',
      },
      {
        titre: 'Nommer la machine',
        texte:
          'Je donne un nom à la machine (hostname), qui l’identifie sur le réseau. Je laisse le domaine vide : la VM ne fait partie d’aucun domaine pour l’instant. [À REMPLIR : nom choisi]',
      },
      {
        titre: 'Créer les comptes',
        texte:
          'Je définis un mot de passe robuste pour root, le compte qui a tous les droits, puis je crée un compte utilisateur normal pour le travail courant. À savoir : quand root a un mot de passe, l’utilisateur n’est pas ajouté au groupe sudo, je le fais après l’installation.',
      },
      {
        titre: 'Partitionner le disque avec LVM',
        texte:
          'Je choisis le partitionnement assisté sur tout le disque avec LVM : il permet d’agrandir un volume ou d’ajouter un disque plus tard sans réinstaller. Je garde tout dans une seule partition (le plus simple pour débuter), je confirme l’écriture sur le disque virtuel vide et j’utilise tout l’espace disponible. Debian crée un volume pour le système en ext4, un volume d’échange (swap) et une petite partition de démarrage.',
      },
      {
        titre: 'Choisir le miroir et les logiciels',
        texte:
          'Grâce au NAT, la VM a accès à Internet : j’utilise un miroir réseau en France (deb.debian.org) pour récupérer des paquets à jour, et je refuse l’envoi de statistiques d’utilisation. Au choix des logiciels, je garde « serveur SSH » et « utilitaires usuels du système » et je décoche l’environnement de bureau, inutile sur un serveur.',
      },
      {
        titre: 'Installer GRUB et redémarrer',
        texte:
          'J’installe le chargeur de démarrage GRUB sur le disque principal (/dev/sda), sans lui la VM ne saurait pas lancer Debian. Je retire l’ISO du lecteur virtuel, je redémarre et je me connecte avec mon compte.',
      },
      {
        titre: 'Premiers réglages',
        texte:
          'Connexion en root, mise à jour du système, installation de sudo et ajout de l’utilisateur au groupe sudo pour ne plus travailler directement en root.',
        code: 'apt update && apt upgrade -y\napt install sudo -y\nusermod -aG sudo <utilisateur>',
      },
      {
        titre: 'Installer les outils VMware',
        texte:
          'Installation d’open-vm-tools pour une meilleure intégration avec VMware : synchronisation de l’heure, arrêt propre de la VM depuis l’hyperviseur, meilleures performances.',
        code: 'apt install open-vm-tools -y',
      },
      {
        titre: 'Configurer une adresse IP fixe',
        texte:
          'Un serveur doit garder la même adresse. En NAT, l’adresse est choisie dans le sous-réseau VMnet8 (visible dans l’éditeur de réseau virtuel de VMware) et la passerelle est l’adresse en .2 de ce réseau. Modification du fichier /etc/network/interfaces, puis redémarrage du réseau et test d’accès à Internet. Les valeurs ci-dessous sont des exemples. [À REMPLIR : sous-réseau VMnet8 et adresse IP de la VM]',
        code:
          'nano /etc/network/interfaces\n\nauto ens33\niface ens33 inet static\n  address 192.168.80.50/24\n  gateway 192.168.80.2\n  dns-nameservers 8.8.8.8\n\nsystemctl restart networking\nip a\nping -c 4 debian.org',
      },
      {
        titre: 'Accéder à la VM en SSH',
        texte:
          'Vérification que le service SSH tourne, puis connexion depuis l’ordinateur hôte (le seul à joindre directement la VM en NAT) pour administrer le serveur sans passer par la console VMware.',
        code: 'systemctl status ssh\n\n# Depuis l’ordinateur hôte :\nssh <utilisateur>@192.168.80.50',
      },
      {
        titre: 'Prendre un snapshot',
        texte:
          'Une fois le serveur prêt, création d’un snapshot (instantané) dans VMware : il permet de revenir à cet état propre si une installation se passe mal dans les ateliers suivants.',
      },
    ],
    noteEtapes: '[À REMPLIR : captures de la création de la VM, de l’installation de Debian et de la connexion SSH]',
    outils: ['VMware', 'Debian 13', 'Linux', 'NAT', 'Ligne de commande', 'SSH', 'open-vm-tools'],
    resultat:
      'Une VM Debian 13 fonctionnelle, à jour, connectée à Internet en NAT, avec une adresse IP fixe, administrable à distance en SSH et sauvegardée par un snapshot, prête à recevoir des services.',
    competences: [
      {
        titre: 'Mettre à disposition un service',
        texte: 'Préparation et installation d’un serveur Linux virtualisé, base des services déployés ensuite, avec tests de connexion.',
      },
      {
        titre: 'Gérer le patrimoine informatique',
        texte: 'Utilisation de la virtualisation pour optimiser les ressources matérielles et sauvegarde de l’état du serveur par snapshot.',
      },
    ],
    documents: [{ label: '[À REMPLIR : procédure de création de la VM en PDF]' }],
  },
  {
    slug: 'atelier-cisco',
    categorie: 'atelier',
    code: 'AP',
    badge: 'Atelier pro · Cisco',
    titre: 'VLAN et routage Cisco',
    meta: 'VLAN · Trunk · Routage',
    resume: 'Segmentation d’un réseau en VLAN, liaisons trunk, routage inter-VLAN et routage statique sur équipements Cisco.',
    lead: 'Segmentation d’un réseau en VLAN et mise en place du routage pour faire communiquer les différents réseaux.',
    contexte: [
      "Dans le cadre de l'atelier professionnel du BTS SIO option SISR à H3 Hitema, l'objectif était de configurer l'infrastructure réseau d'une organisation sur des équipements Cisco.",
      'Un réseau « à plat », où tous les postes sont dans le même réseau, pose des problèmes de sécurité et de performance : on le découpe en VLAN, puis on configure le routage pour que les réseaux communiquent.',
    ],
    besoins: ['Un VLAN par service', 'Plan d’adressage IP', 'Liaisons trunk', 'Routage inter-VLAN', 'Routage entre réseaux'],
    contraintes: '[À REMPLIR : nombre de VLAN, de switchs et de routeurs, Packet Tracer ou matériel réel]',
    etapes: [
      {
        titre: 'Plan d’adressage',
        texte: 'Un sous-réseau par VLAN. Les valeurs ci-dessous sont des exemples. [À REMPLIR : vos VLAN et adresses]',
        code: 'VLAN 10  ADMIN  192.168.10.0/24  passerelle 192.168.10.254\nVLAN 20  USERS  192.168.20.0/24  passerelle 192.168.20.254',
      },
      {
        titre: 'Créer les VLAN',
        texte: 'Création des VLAN sur le switch et affectation des ports en mode access.',
        code: 'vlan 10\n name ADMIN\ninterface range fa0/1-10\n switchport mode access\n switchport access vlan 10',
      },
      {
        titre: 'Liaison trunk 802.1Q',
        texte: 'Vers le routeur ou entre switchs, pour faire passer plusieurs VLAN sur un même câble.',
        code: 'interface gi0/1\n switchport mode trunk',
      },
      {
        titre: 'Routage inter-VLAN',
        texte: 'Router-on-a-stick : une sous-interface par VLAN sur le routeur.',
        code: 'interface gi0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.254 255.255.255.0',
      },
      {
        titre: 'Routage statique',
        texte: 'Routes statiques vers les réseaux distants.',
        code: 'ip route 192.168.30.0 255.255.255.0 10.0.0.2',
      },
      {
        titre: 'Tester',
        texte: 'Ping entre postes de VLAN différents, puis vérification des tables.',
        code: 'show vlan brief\nshow interfaces trunk\nshow ip route',
      },
    ],
    noteEtapes: '[À REMPLIR : schéma de la topologie et captures des tests]',
    outils: ['Cisco IOS', 'Switchs Cisco', 'Routeurs Cisco', 'VLAN', 'Trunk 802.1Q', 'Routage statique', 'IPv4'],
    resultat:
      'Le réseau est découpé par service, les postes communiquent entre VLAN par le routeur et les réseaux distants sont joignables grâce aux routes.',
    competences: [
      {
        titre: 'Travailler en mode projet',
        texte: 'Analyse du besoin, plan d’adressage, configuration étape par étape et validation par des tests.',
      },
      {
        titre: 'Mettre à disposition un service',
        texte: 'Déploiement d’une infrastructure réseau segmentée et tests de bon fonctionnement.',
      },
    ],
    documents: [{ label: '[À REMPLIR : schéma réseau et configurations]' }],
  },
];

export const trouverProjet = (slug: string): Projet | undefined => projets.find((p) => p.slug === slug);
