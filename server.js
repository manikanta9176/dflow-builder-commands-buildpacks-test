const http = require('node:http')

const port = Number(process.env.PORT) || 3000

const server = http.createServer((_req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(
    JSON.stringify({
      ok: true,
      source: 'custom-start-command-test',
      builder: 'buildpacks',
    }),
  )
})

server.listen(port, '0.0.0.0', () => {
  console.log(`listening on ${port}`)
})
