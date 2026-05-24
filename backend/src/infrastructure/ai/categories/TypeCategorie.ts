import { api } from "../../api/baseApi";
import {}

export class TypeCategorie {
    

}

const esquemaClassificacao = {
  type: "OBJECT",
  properties: {
    rotulo: {
      type: "STRING",
      enum: [
        "PLAYER_CREATED_RULE",
        "PLAYER_CREATED_HOUSE",
        "PLAYER_DELETED_RULE",
        "PLAYER_DELETED_HOUSE"
      ]
    }
  },
  required: ["rotulo"]
};