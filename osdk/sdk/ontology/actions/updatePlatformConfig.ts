import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updatePlatformConfig {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasDtboBlob: {
      displayName: 'HasDtboBlob';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    initScriptPath: {
      displayName: 'InitScriptPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    socName: {
      displayName: 'SocName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ueventdPath: {
      displayName: 'UeventdPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates Exynos7884B platform configuration paths and DTBO blob status after a repository sync.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasDtboBlob?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly initScriptPath: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly socName: ActionParam.PrimitiveType<'string'>;

    readonly ueventdPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates Exynos7884B platform configuration paths and DTBO blob status after a repository sync.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePlatformConfig.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePlatformConfig.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates Exynos7884B platform configuration paths and DTBO blob status after a repository sync.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasDtboBlob]
 * @param {ActionParam.PrimitiveType<"string">} initScriptPath
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} socName
 * @param {ActionParam.PrimitiveType<"string">} ueventdPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updatePlatformConfig extends ActionDefinition<updatePlatformConfig.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePlatformConfig';
    description: 'Updates Exynos7884B platform configuration paths and DTBO blob status after a repository sync.';
    displayName: 'Update Platform Config';
    modifiedEntities: {
      PlatformConfig: {
        created: true;
        modified: false;
      };
    };
    parameters: updatePlatformConfig.ParamsDefinition;
    rid: 'ri.action.update-platform-config';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-platform-config';

    signatures: updatePlatformConfig.Signatures;
  };
  apiName: 'updatePlatformConfig';
  type: 'action';
  unsanitizedApiName: 'update-platform-config';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePlatformConfig: updatePlatformConfig = {
  apiName: 'updatePlatformConfig',
  type: 'action',
  unsanitizedApiName: 'update-platform-config',
  osdkMetadata: $osdkMetadata,
};
