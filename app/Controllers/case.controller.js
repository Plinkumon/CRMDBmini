const Case = require("../Models/Case");

exports.createCase = async (req, res) => {
  const case1 = await Case.create(req.body);
  res.status(201).json(case1);
};

exports.getCase = async (req, res) => {
  const cases = await Case.find();
  res.json(cases);
};

exports.updateCaseById = async (req, res)=> {
   try {
    const updatedCase = await Case.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedCase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

exports.patchCaseById = async (req, res)=> {
   try {
    const updatedCase = await Case.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedCase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

exports.deleteCaseById = async (req, res) => {
  try {
    const deletedCase = await Case.findByIdAndDelete(req.params.id);

    if (!deletedCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    res.status(200).json({
      message: "Case deleted successfully",
      deletedCase
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
