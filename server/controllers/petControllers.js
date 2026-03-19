// TODO: Import the Pet model
const petModel = require('../models/petModel.js');
// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).send({ message: "Invalid Name" });
  }

  const newPet = petModel.create(name);
  res.send(newPet);
};

module.exports.listPets = (req, res) => {
  const petsList = petModel.list();
  res.send(petsList);
};

module.exports.getPet = (req, res) => {
  const { id } = req.params;
  const pet = petModel.find(Number(id));

  if (!pet) {
    return res.status(404).send({
      message: `No pet with the id ${id}`
    });
  }
  res.send(pet);
};

module.exports.updatePet = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).send({ message: "Invalid Name" });
  }

  const { id } = req.params;
  const updatedPet = petModel.update(Number(id), name);

  if (!updatedPet) {
    return res.status(404).send({
      message: `No pet with the id ${id}`
    });
  }

  res.send(updatedPet);
};

module.exports.deletePet = (req, res) => {
  const { id } = req.params;
  const didDelete = petModel.destroy(Number(id));

  if (!didDelete) {
    return res.status(404).send({
      message: `No pet with the id ${id}`
    });
  }

  res.send(didDelete);
};
