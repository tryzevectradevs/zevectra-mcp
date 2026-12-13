# Zevectra MCP

Model Context Protocol stdio server for the Zevectra simulation API. Uses the established v1 MCP SDK transport for compatibility. No wallet, signing, custody or blockchain writes.

Node 22+, npm install, npm test, npm start. Start zevectra-api first. Set ZEVECTRA_API_URL (defaults to http://127.0.0.1:8787) and optionally ZEVECTRA_API_TOKEN. Tools for reading capacity, quoting and inspecting commitments are enabled by default. Simulation mutations require ZEVECTRA_ENABLE_SIM_WRITES=true. The API resets on restart. Never use this for real settlement.

Example desktop configuration is in config/claude_desktop.example.json; replace the path with your local checkout.
