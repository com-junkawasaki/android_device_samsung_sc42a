<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/android_device_samsung_sc42a — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-android-device-samsung-sc42a-v1`
- **Display Name**: Samsung SC42A Recovery Build Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `samsungSc42aRecoveryBuildToRepositoryAnchor` -> `gov.RepositoryAnchor`, `samsungSc42aRecoveryBuildToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DeviceModel` (PK: `entityId`) — Represents a Samsung device model variant targeted by this recovery build tree.
- `BuildRecipe` (PK: `entityId`) — A Makefile or mk file that defines build targets, dependencies, and compilation flags for the recovery image.
- `RecoveryImage` (PK: `entityId`) — A compiled recovery image artifact produced by the TWRP build pipeline.
- `PlatformConfig` (PK: `entityId`) — Exynos7884B-specific platform configuration including init scripts, ueventd rules, and DTBO blobs.
- `CiWorkflow` (PK: `entityId`) — A GitHub Actions workflow definition that orchestrates automated TWRP builds.
- `RecoveryMountPoint` (PK: `entityId`) — A filesystem mount point defined in recovery.fstab for the recovery environment.
