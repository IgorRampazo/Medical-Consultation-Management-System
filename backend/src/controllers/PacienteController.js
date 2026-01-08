// ____________________________________________ //
// ********** Controller: Paciente ************ //

const PacienteModel = require('../models/PacienteModel');

class PacienteController
{

   //  ? ----- crud: criar paciente ----- ? //

   static async criar(req, res)
   {
      const paciente = new PacienteModel(req.body);

      await paciente.save()
         .then(resp => res.status(200).json(resp))
         .catch(err  => res.status(500).json(err));
   }


   //  ? ----- crud: atualizar paciente ----- ? //

   static async atualizar(req, res)
   {
      await PacienteModel.findByIdAndUpdate(
         { _id: req.params.id },
         req.body,
         { new: true }
      )
      .then(resp => res.status(200).json(resp))
      .catch(err  => res.status(500).json(err));
   }


   //  ? ----- crud: listar pacientes ----- ? //
   
   static async listar(req, res)
   {
      let filtros = {};

      //  ? ----- filtro: nome ----- ? //

      if (req.query.nome)
         filtros.nome = { $regex: req.query.nome, $options: 'i' };

      //  ? ----- filtro: vínculo ----- ? //
      if (req.query.vinculo)
         filtros.vinculo = req.query.vinculo;

      await PacienteModel.find(filtros)
         .sort('nome')
         .then(resp => res.status(200).json(resp))
         .catch(err  => res.status(500).json(err));
   }


   //  ? ----- crud: buscar por id ----- ? //

   static async buscar(req, res)
   {
      await PacienteModel.findById(req.params.id)
         .then(resp => res.status(200).json(resp))
         .catch(err  => res.status(500).json(err));
   }


   //  ? ----- crud: deletar paciente ----- ? //

   static async deletar(req, res)
   {
      await PacienteModel.deleteOne({ _id: req.params.id })
         .then(resp => res.status(200).json(resp))
         .catch(err  => res.status(500).json(err));
   }

}

module.exports = PacienteController;