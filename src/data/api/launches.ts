import type { TypedDocumentNode } from "@apollo/client";
import gql from "graphql-tag";
import type { Launch } from "../types/launches";

export const GET_LAUNCHES: TypedDocumentNode<{ launches: Launch[] }> = gql(`
query getLaunches($limit: Int, $offset: Int, $sort: String, $order: String) {
  launches(limit: $limit, offset: $offset, sort: $sort, order: $order) {
    id
    launch_success
    launch_date_unix
    mission_name
    rocket {
      rocket_name
      rocket {
      cost_per_launch
      active
        mass {
          kg
        }
      }
    }
    
  }

}
`);
