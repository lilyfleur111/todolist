const express = require("express")
const bodyParser = require("body-parser")

const app = express()
app.use(bodyParser.json())

let items = [
  { id: 1, name: "Item One" },
  { id: 2, name: "Item Two" }
]

// CREATE
app.post("/items", (req, res) => {
  const newItem = {
    id: items.length + 1,
    name: req.body.name
  }
  items.push(newItem)
  res.json(newItem)
})

// READ
app.get("/items", (req, res) => {
  res.json(items)
})

// UPDATE
app.put("/items/:id", (req, res) => {
  const id = parseInt(req.params.id)
  const item = items.find(i => i.id === id)

  if (item) {
    item.name = req.body.name
    res.json(item)
  } else {
    res.status(404).send("Item not found")
  }
})

// DELETE
app.delete("/items/:id", (req, res) => {
  const id = parseInt(req.params.id)
  items = items.filter(i => i.id !== id)
  res.send("Item deleted")
})

app.listen(3000, () => {
  console.log("Server running on port 3000")
})