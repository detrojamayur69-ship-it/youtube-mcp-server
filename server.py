from mcp.server.fastmcp import FastMCP

mcp = FastMCP("youtube-mcp-server")

@mcp.tool()
def hello_youtube() -> str:
    """Test the YouTube MCP server."""
    return "YouTube MCP Server is working!"

if __name__ == "__main__":
    mcp.run()
