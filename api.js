import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  GetCommand,
  UpdateCommand,
  DeleteCommand
} from "@aws-sdk/lib-dynamodb";

const TABLE_NAME = process.env.TABLE_NAME;

// Create DynamoDB DocumentClient (best practice)
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export const handler = async (event) => {
  console.log("event", event);

  try {
    // -----------------------------
    // CREATE (POST)
    // -----------------------------
    if (event.httpMethod === "POST") {
      const result = await handleCreateUser(JSON.parse(event.body));
      return ok(result);
    }

    // -----------------------------
    // READ (GET)
    // -----------------------------
    if (event.httpMethod === "GET") {
      if (event.pathParameters && event.pathParameters.id) {
        const userId = event.pathParameters.id;
        const result = await handleGetUserById(userId);
        return ok(result);
      }

      const result = await handleGetUsers();
      return ok(result);
    }

    // -----------------------------
    // UPDATE (PUT)
    // -----------------------------
    if (event.httpMethod === "PUT") {
      const userId = event.pathParameters.id;
      const body = JSON.parse(event.body);

      const result = await handleUpdateUserById(userId, body);
      return ok(result);
    }

    // -----------------------------
    // DELETE (DELETE)
    // -----------------------------
    if (event.httpMethod === "DELETE") {
      const userId = event.pathParameters.id;

      const result = await handleDeleteUserById(userId);
      return ok(result);
    }

    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Unsupported HTTP method" }),
    };

  } catch (err) {
    console.error("ERROR:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};

const ok = (body) => ({
  statusCode: 200,
  body: JSON.stringify(body)
});

// ---------------------------------------
// DynamoDB FUNCTIONS (SDK v3)
// ---------------------------------------

async function handleCreateUser(item) {
  return await ddb.send(new PutCommand({
    TableName: TABLE_NAME,
    Item: item
  }));
}

async function handleGetUsers() {
  return await ddb.send(new ScanCommand({
    TableName: TABLE_NAME
  }));
}

async function handleGetUserById(userId) {
  return await ddb.send(new GetCommand({
    TableName: TABLE_NAME,
    Key: { user_id: userId }
  }));
}

async function handleUpdateUserById(userId, item) {
  return await ddb.send(new UpdateCommand({
    TableName: TABLE_NAME,
    Key: { user_id: userId },
    UpdateExpression: "set #n = :n, #j = :j",
    ExpressionAttributeNames: {
      "#n": "name",
      "#j": "job"
    },
    ExpressionAttributeValues: {
      ":n": item.name,
      ":j": item.job
    },
    ReturnValues: "UPDATED_NEW"
  }));
}

async function handleDeleteUserById(userId) {
  return await ddb.send(new DeleteCommand({
    TableName: TABLE_NAME,
    Key: { user_id: userId }
  }));
}
