/**
 * @generated SignedSource<<e6cfd612f458e9bc085bbc4a803c1f04>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from "relay-runtime";
export type TaskModelStatus = "COMPLETED" | "PENDING" | "%future added value";
export type ToggleStatusMutation$variables = {
  id: number;
  status: TaskModelStatus;
};
export type ToggleStatusMutation$data = {
  readonly updateTaskStatus:
    | {
        readonly id: number;
        readonly status: TaskModelStatus;
      }
    | null
    | undefined;
};
export type ToggleStatusMutation = {
  response: ToggleStatusMutation$data;
  variables: ToggleStatusMutation$variables;
};

const node: ConcreteRequest = (function () {
  var v0 = [
      {
        defaultValue: null,
        kind: "LocalArgument",
        name: "id",
      },
      {
        defaultValue: null,
        kind: "LocalArgument",
        name: "status",
      },
    ],
    v1 = [
      {
        alias: null,
        args: [
          {
            kind: "Variable",
            name: "id",
            variableName: "id",
          },
          {
            kind: "Variable",
            name: "status",
            variableName: "status",
          },
        ],
        concreteType: "TaskModel",
        kind: "LinkedField",
        name: "updateTaskStatus",
        plural: false,
        selections: [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "id",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "status",
            storageKey: null,
          },
        ],
        storageKey: null,
      },
    ];
  return {
    fragment: {
      argumentDefinitions: v0 /*: any*/,
      kind: "Fragment",
      metadata: null,
      name: "ToggleStatusMutation",
      selections: v1 /*: any*/,
      type: "Mutation",
      abstractKey: null,
    },
    kind: "Request",
    operation: {
      argumentDefinitions: v0 /*: any*/,
      kind: "Operation",
      name: "ToggleStatusMutation",
      selections: v1 /*: any*/,
    },
    params: {
      cacheID: "6a44cd6e8b860db7ef301d36cdf8574e",
      id: null,
      metadata: {},
      name: "ToggleStatusMutation",
      operationKind: "mutation",
      text: "mutation ToggleStatusMutation(\n  $id: String!\n  $status: TaskModelStatus!\n) {\n  updateTaskStatus(id: $id, status: $status) {\n    id\n    status\n  }\n}\n",
    },
  };
})();

(node as any).hash = "4e8856e0b396755a46cf964f4fe9d484";

export default node;
