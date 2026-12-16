import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDeviceModel = defineObject({
  apiName: "DeviceModel",
  displayName: "Device Model",
  pluralDisplayName: "Device Models",
  description: "Represents a Samsung device model variant targeted by this recovery build tree.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelCode: str(),
    socPlatform: str(),
    carrierVariant: str(),
    isFlagship: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildRecipe = defineObject({
  apiName: "BuildRecipe",
  displayName: "Build Recipe",
  pluralDisplayName: "Build Recipes",
  description: "A Makefile or mk file that defines build targets, dependencies, and compilation flags for the recovery image.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recipePath: str(),
    recipeType: str(),
    lineCount: int(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryImage = defineObject({
  apiName: "RecoveryImage",
  displayName: "Recovery Image",
  pluralDisplayName: "Recovery Images",
  description: "A compiled recovery image artifact produced by the TWRP build pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imageName: str(),
    imageSizeBytes: int(),
    buildTimestamp: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlatformConfig = defineObject({
  apiName: "PlatformConfig",
  displayName: "Platform Configuration",
  pluralDisplayName: "Platform Configurations",
  description: "Exynos7884B-specific platform configuration including init scripts, ueventd rules, and DTBO blobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    socName: str(),
    initScriptPath: str(),
    ueventdPath: str(),
    hasDtboBlob: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCiWorkflow = defineObject({
  apiName: "CiWorkflow",
  displayName: "CI Workflow",
  pluralDisplayName: "CI Workflows",
  description: "A GitHub Actions workflow definition that orchestrates automated TWRP builds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    triggerBranch: str(),
    runnerOs: str(),
    isNightly: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryMountPoint = defineObject({
  apiName: "RecoveryMountPoint",
  displayName: "Recovery Mount Point",
  pluralDisplayName: "Recovery Mount Points",
  description: "A filesystem mount point defined in recovery.fstab for the recovery environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mountPath: str(),
    filesystemType: str(),
    deviceNode: str(),
    isReadOnly: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceModelHasBuildRecipe = defineLink({
  apiName: "deviceModelHasBuildRecipe",
  one: {
    object: objDeviceModel,
    metadata: {
      apiName: "buildRecipes",
      displayName: "buildRecipes",
      pluralDisplayName: "buildRecipes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildRecipe,
    metadata: {
      apiName: "deviceModel",
      displayName: "deviceModel",
      pluralDisplayName: "deviceModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildRecipeProducesRecoveryImage = defineLink({
  apiName: "buildRecipeProducesRecoveryImage",
  one: {
    object: objBuildRecipe,
    metadata: {
      apiName: "producedImages",
      displayName: "producedImages",
      pluralDisplayName: "producedImages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryImage,
    metadata: {
      apiName: "sourceRecipe",
      displayName: "sourceRecipe",
      pluralDisplayName: "sourceRecipe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceModelUsesPlatformConfig = defineLink({
  apiName: "deviceModelUsesPlatformConfig",
  one: {
    object: objDeviceModel,
    metadata: {
      apiName: "platformConfigs",
      displayName: "platformConfigs",
      pluralDisplayName: "platformConfigs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlatformConfig,
    metadata: {
      apiName: "deviceModel",
      displayName: "deviceModel",
      pluralDisplayName: "deviceModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCiWorkflowBuildsRecoveryImage = defineLink({
  apiName: "ciWorkflowBuildsRecoveryImage",
  one: {
    object: objCiWorkflow,
    metadata: {
      apiName: "builtImages",
      displayName: "builtImages",
      pluralDisplayName: "builtImages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryImage,
    metadata: {
      apiName: "sourceWorkflow",
      displayName: "sourceWorkflow",
      pluralDisplayName: "sourceWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlatformConfigDefinesMountPoints = defineLink({
  apiName: "platformConfigDefinesMountPoints",
  one: {
    object: objPlatformConfig,
    metadata: {
      apiName: "mountPoints",
      displayName: "mountPoints",
      pluralDisplayName: "mountPoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryMountPoint,
    metadata: {
      apiName: "platformConfig",
      displayName: "platformConfig",
      pluralDisplayName: "platformConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "samsungSc42aRecoveryBuildToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "samsungSc42aRecoveryBuildGovernedRecords",
      displayName: "samsungSc42aRecoveryBuildGovernedRecords",
      pluralDisplayName: "samsungSc42aRecoveryBuildGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "samsungSc42aRecoveryBuildToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "samsungSc42aRecoveryBuildDomainItems",
      displayName: "samsungSc42aRecoveryBuildDomainItems",
      pluralDisplayName: "samsungSc42aRecoveryBuildDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDeviceModel = defineCreateObjectAction({
  objectType: objDeviceModel,
  apiName: "register-device-model",
  displayName: "Register Device Model",
  description: "Registers a new Samsung device model variant into the ontology with its SoC platform and carrier details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelCode: reqStr(),
    socPlatform: reqStr(),
    carrierVariant: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateBuildRecipe = defineCreateObjectAction({
  objectType: objBuildRecipe,
  apiName: "validate-build-recipe",
  displayName: "Validate Build Recipe",
  description: "Runs syntax and dependency checks on a Makefile-based build recipe to ensure correctness before invocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recipePath: reqStr(),
    recipeType: reqStr(),
    lineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRecoveryImage = defineCreateObjectAction({
  objectType: objRecoveryImage,
  apiName: "promote-recovery-image",
  displayName: "Promote Recovery Image",
  description: "Marks a recovery image as verified and promotes it for distribution by setting the isVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    imageName: reqStr(),
    imageSizeBytes: reqInt(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePlatformConfig = defineCreateObjectAction({
  objectType: objPlatformConfig,
  apiName: "update-platform-config",
  displayName: "Update Platform Config",
  description: "Updates Exynos7884B platform configuration paths and DTBO blob status after a repository sync.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    socName: reqStr(),
    initScriptPath: reqStr(),
    ueventdPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerCiWorkflow = defineCreateObjectAction({
  objectType: objCiWorkflow,
  apiName: "trigger-ci-workflow",
  displayName: "Trigger CI Workflow",
  description: "Manually triggers the GitHub Actions TWRP build workflow for a specified branch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowName: reqStr(),
    triggerBranch: reqStr(),
    runnerOs: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
