export const REPO_FULL_NAME = "com-junkawasaki/android_device_samsung_sc42a" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-android-device-samsung-sc42a-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.samsungsc42arecoverybuild" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiAndroidDeviceSamsungSc42a" as const;
export const ONTOLOGY_DISPLAY_NAME = "Samsung SC42A Recovery Build Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Samsung Galaxy S4 Active (SC42A) TWRP recovery build artifacts, device configurations, and Exynos7884B platform integrations." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "samsungSc42aRecoveryBuildToRepositoryAnchor",
    "fromObject": "DeviceModel",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "samsungSc42aRecoveryBuildToCanonicalParent",
    "fromObject": "DeviceModel",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/samsung-sc42a-recovery-build-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeviceModel": "entityId",
  "BuildRecipe": "entityId",
  "RecoveryImage": "entityId",
  "PlatformConfig": "entityId",
  "CiWorkflow": "entityId",
  "RecoveryMountPoint": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-device-model": {
    "objectType": "DeviceModel",
    "primaryKey": "entityId"
  },
  "validate-build-recipe": {
    "objectType": "BuildRecipe",
    "primaryKey": "entityId"
  },
  "promote-recovery-image": {
    "objectType": "RecoveryImage",
    "primaryKey": "entityId"
  },
  "update-platform-config": {
    "objectType": "PlatformConfig",
    "primaryKey": "entityId"
  },
  "trigger-ci-workflow": {
    "objectType": "CiWorkflow",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
