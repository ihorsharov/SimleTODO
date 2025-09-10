/**
 * @generated SignedSource<<7aab744b1d29fc0aa4adb31ddffd6aad>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type TaskModelStatus = "COMPLETED" | "PENDING" | "%future added value";
export type TaskListToggleStatusMutation$variables = {
  id: string;
  status: TaskModelStatus;
};
export type TaskListToggleStatusMutation$data = {
  readonly updateTaskStatus: {
    readonly id: number;
    readonly status: TaskModelStatus;
  } | null | undefined;
};
export type TaskListToggleStatusMutation = {
  response: TaskListToggleStatusMutation$data;
  variables: TaskListToggleStatusMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "status"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "id",
        "variableName": "id"
      },
      {
        "kind": "Variable",
        "name": "status",
        "variableName": "status"
      }
    ],
    "concreteType": "TaskModel",
    "kind": "LinkedField",
    "name": "updateTaskStatus",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "status",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "TaskListToggleStatusMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "TaskListToggleStatusMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "8a47f935e88f8725b9f2342cb7ff75a9",
    "id": null,
    "metadata": {},
    "name": "TaskListToggleStatusMutation",
    "operationKind": "mutation",
    "text": "mutation TaskListToggleStatusMutation(\n  $id: String!\n  $status: TaskModelStatus!\n) {\n  updateTaskStatus(id: $id, status: $status) {\n    id\n    status\n  }\n}\n"
  }
};
})();

(node as any).hash = "70d29473f184bfe142396b52ed7d7877";

export default node;
