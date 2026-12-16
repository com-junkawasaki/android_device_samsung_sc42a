import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerCiWorkflow {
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
    isNightly: {
      displayName: 'IsNightly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    runnerOs: {
      displayName: 'RunnerOs';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerBranch: {
      displayName: 'TriggerBranch';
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
    workflowName: {
      displayName: 'WorkflowName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Manually triggers the GitHub Actions TWRP build workflow for a specified branch.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNightly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runnerOs: ActionParam.PrimitiveType<'string'>;

    readonly triggerBranch: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Manually triggers the GitHub Actions TWRP build workflow for a specified branch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerCiWorkflow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerCiWorkflow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Manually triggers the GitHub Actions TWRP build workflow for a specified branch.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isNightly]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} runnerOs
 * @param {ActionParam.PrimitiveType<"string">} triggerBranch
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workflowName
 */
export interface triggerCiWorkflow extends ActionDefinition<triggerCiWorkflow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerCiWorkflow';
    description: 'Manually triggers the GitHub Actions TWRP build workflow for a specified branch.';
    displayName: 'Trigger CI Workflow';
    modifiedEntities: {
      CiWorkflow: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerCiWorkflow.ParamsDefinition;
    rid: 'ri.action.trigger-ci-workflow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-ci-workflow';

    signatures: triggerCiWorkflow.Signatures;
  };
  apiName: 'triggerCiWorkflow';
  type: 'action';
  unsanitizedApiName: 'trigger-ci-workflow';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerCiWorkflow: triggerCiWorkflow = {
  apiName: 'triggerCiWorkflow',
  type: 'action',
  unsanitizedApiName: 'trigger-ci-workflow',
  osdkMetadata: $osdkMetadata,
};
