exports.handler = async (event) => {
  try {
    const params = event.queryStringParameters || {};

    const symbol = params.symbol;
    const mult = params.mult || 15;
    const span = params.span || "minute";
    const limit = params.limit || 500;

    if (!symbol) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: "Missing symbol"
        })
      };
    }

    const end = new Date();
    const start = new Date(
      end.getTime() - 1000 * 60 * 60 * 24 * 14
    );

    const from = start.toISOString().split("T")[0];
    const to = end.toISOString().split("T")[0];

    const apiKey = process.env.MASSIVE_API_KEY;

    const url =
      `https://api.massive.com/v2/aggs/ticker/${symbol}` +
      `/range/${mult}/${span}/${from}/${to}` +
      `?adjusted=true&sort=asc&limit=${limit}` +
      `&apiKey=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: err.message
      })
    };
  }
};
