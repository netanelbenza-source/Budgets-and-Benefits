export function getrepo(repo) {
  async function cretabudget(body) {
    const result = await repo().selectuser(body);
    if (result.data.length > 0) {
      const err = new Error(",An allocation already exists in the system.");
      err.status = 409;
      throw err;
    }
    const { error, data } = await repo().baseCreate(body);
    if (error) {
      throw error;
    }
    return data;
  }

  async function getbudget(body) {
    const { data } = await repo().selectuser(body);
    const ListToReturn = [];
    for (const obj of data) {
      let counter = 0;
      const spend = await repo().selectuserformspendtransaction({ budgetid: obj.id })
      for (const objspend of spend.data) {

        counter += objspend.amount;
      }
      const amaunt = obj.allocatedAmount - counter;
      const newObj = {
        id: obj.id,
        unit: obj.unit,
        benefitype: obj.benfiType,
        allocatedAmount: obj.allocatedAmount,
        spent: counter,
        remining: amaunt,
      };
      ListToReturn.push(newObj)
    }
    return ListToReturn
  }
  async function getbudgetSpend(id) {
    const spend = await repo().selectuserformspendtransaction({ budgetid: id })
    if (spend.length === 0){
      const err = new Error("not found");
      err.status = 404;
      throw err;

    }
    return spend.data

    
  }

  return { cretabudget, getbudget,getbudgetSpend };
}
