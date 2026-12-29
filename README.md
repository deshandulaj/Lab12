# Ceylon Swift Shipping

Shipment management for BECS 32263 Lab 12 at the University of Kelaniya.

## Start the API

Use Java 17 or 21 and Maven 3.9+. Configure an Atlas database user with read/write access to only lab12_shipments and allow your client IP. Set MONGODB_URI in the environment or in an untracked .env file in the repository root. Use the Atlas driver connection string with percent-encoded credentials. Keep this file private.

From shipment-api run `mvn spring-boot:run`. The API listens on http://localhost:8080/api/shipments and inserts three examples when the collection is empty. The database name is explicitly set to lab12_shipments. To build the jar run `mvn package`.

## Start the UI

With Node 22.12+ or Node 24, run `npm ci` then `npm run dev` from shipment-ui. Open http://localhost:3000. Use `npm run build` for type checking and production output.

## Verify the contract

Run `node verify.mjs` from the repository root with the API running. It creates, updates and deletes its own temporary shipment. GET and POST use the collection URL. GET, PUT and DELETE for a single shipment use /api/shipments/{id}, where id is a 24-character hexadecimal string.

The app is a lab demonstration with no user authentication. Keep it on a trusted development machine.
