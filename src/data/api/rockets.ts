import type { TypedDocumentNode } from "@apollo/client";
import gql from "graphql-tag";
import type { Rocket } from "../types/rockets";

export const GET_ROCKETS: TypedDocumentNode<{ rockets: Rocket[] }> = gql(`
query getRockets($limit: Int) {
  rockets(limit: $limit) {
    id
    success_rate_pct
    name
  }
}
`);
