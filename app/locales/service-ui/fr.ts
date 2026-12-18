import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: "Services",
  hubMetaTitle: "Services",
  hubMetaDescription:
    "Les runtimes, bases de données, serveurs et outils locaux qu'Envis peut installer, configurer et isoler sur macOS, Windows et Linux.",
  hubTitle: "Les services qu'Envis peut gérer",
  hubLede:
    "Envis installe, configure et isole les runtimes, bases de données, serveurs et outils locaux dont vos projets ont besoin. Choisissez un service pour découvrir ce que son panneau gère et comment il s'intègre dans un environnement.",
  hubRunnableTitle: "Services exécutables",
  hubRunnableDescription:
    "Les services exécutables peuvent être démarrés, arrêtés et redémarrés depuis Envis. Ils conservent leur propre répertoire de données, port et configuration au sein de l'environnement.",
  hubToolchainTitle: "Services de chaîne d'outils",
  hubToolchainDescription:
    "Les services de chaîne d'outils sont installés et configurés par Envis, mais ne s'exécutent pas comme un démon. L'activation de l'environnement place leurs binaires dans le PATH du terminal et exporte les variables d'environnement pertinentes.",
  hubCategories: {
    Languages: "Langages",
    Databases: "Bases de données",
    Servers: "Serveurs",
    'Custom & tools': "Personnalisés et outils",
  },
  hubResources: "Autres ressources",
  serviceKindLabels: {
    Runnable: "Exécutable",
    Toolchain: "Chaîne d'outils",
  },
  service: "Service",
  category: "Catégorie",
  type: "Type",
  updated: "Mis à jour",
  whatEnvisManages: "Ce qu'Envis gère",
  configuration: "Configuration",
  gettingStarted: "Premiers pas",
  notes: "Remarques",
  faq: "Questions fréquentes",
  furtherReading: "Pour aller plus loin",
  relatedServices: "Services associés",
  allServices: "Tous les services",
  versionDownloads: "Anciennes versions disponibles",
  allVersionDownloads: "Toutes les versions disponibles",
  docs: "Documentation Envis",
  guides: "Guides Envis",
  corepackGuide: "Guide Corepack",
  npmGuide: "Guide du registre npm",
}
