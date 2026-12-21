
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "youtube-mcp-server",
  version: "1.0.0"
});

server.tool(
  "youtube_info",
  "Get basic YouTube channel information",
  {},
  async () => ({
    content: [
      {
        type: "text",
        text: "YouTube MCP Server is running successfully!"
      }
    ]
  })
);

const transport = new StdioServerTransport();
await server.connect(transport);
