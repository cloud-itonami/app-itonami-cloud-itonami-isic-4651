import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyExport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationDate: {
      displayName: 'ClassificationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deemedExportFlag: {
      displayName: 'DeemedExportFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    eccnCode: {
      displayName: 'EccnCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseRequired: {
      displayName: 'LicenseRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Run ECCN classification and license-authorization determination for a tech order item.
   */
  export interface Params {
    readonly classificationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deemedExportFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly eccnCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly licenseRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run ECCN classification and license-authorization determination for a tech order item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyExport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyExport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run ECCN classification and license-authorization determination for a tech order item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [classificationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [deemedExportFlag]
 * @param {ActionParam.PrimitiveType<"string">} eccnCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} licenseRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyExport extends ActionDefinition<classifyExport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyExport';
    description: 'Run ECCN classification and license-authorization determination for a tech order item.';
    displayName: 'Classify Export';
    modifiedEntities: {
      ExportClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyExport.ParamsDefinition;
    rid: 'ri.action.classify-export';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-export';

    signatures: classifyExport.Signatures;
  };
  apiName: 'classifyExport';
  type: 'action';
  unsanitizedApiName: 'classify-export';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyExport: classifyExport = {
  apiName: 'classifyExport',
  type: 'action',
  unsanitizedApiName: 'classify-export',
  osdkMetadata: $osdkMetadata,
};
