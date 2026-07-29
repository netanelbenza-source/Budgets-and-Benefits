

export function GetRepo(repo) {
  async function postSolder(detail) {
    const { id, body } = detail;
    const isfind = await repo().FindUserById(id);
    console.log(isfind)
    console.log(1)
    if (isfind) {
      console.log('dddddddddddddddddddd')
      const err = new Error("A benefit is already registered for this soldier");
      err.status = 409;
      throw err;
    }
    const {
      unit,
      benefitType,
      details,
      decisionReason,
      budgetApproved,
      startData,
    } = body;
    console.log(details);
    if (benefitType === "giftcard") {
      const list = ["cardprovider", "monthlyvalue", "validmerchants"];
      const bolien = Object.keys(details).every((key) => list.includes(key));
      console.log(bolien)
      if (!bolien) {
        const err = new Error("The request is invalid");
        err.status = 400;
        return err;
      }
    }
    if (benefitType === "diningHall") {
      const listi = ["baseld", "kosherlevel", "mealtimes"];
      const bolien = Object.keys(details).every((key) => listi.includes(key));
      if (!bolien) {
        const err = new Error("The request is invalid");
        err.status = 400;
        return err;
      }
    }
    const benfitperiod = {
      startData: startData,
      endData: null,
      decisionReason: decisionReason,
      budgetApproved: budgetApproved,
      benefitType: benefitType,
      details: details,
    };
    const welfare = {
      soldierid: id,
      unit: unit,
      currentType: benefitType,
      history: [benfitperiod],
    };
    console.log(welfare);
    await repo().InsertToMongo(welfare);
    return welfare;
  }
  
  
  
  async function getListbyid(id){
    const User = await repo().FindUserById(id)
    if (User === null){
        const err = new Error("not found");
        err.status = 404;
        return err}

    return User  } 

return { postSolder,getListbyid };
}

// const a = {'cardprovider':1,'monthlyvalue':2,'validmerchants':3}

// const list = ['cardprovidr','monthlyvalue','validmerchants']
// const bolien = Object.keys(a).every(key => list.includes(key))

// console.log(bolien)
