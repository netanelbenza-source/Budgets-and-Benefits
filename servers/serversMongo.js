function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % 2 === 0) return false;
  }
  return true;
}

export function GetRepo(repo) {
  async function postSolder(detail) {
    const { id, body } = detail;
    const isfind = await repo().FindUserById(id);
    if (isfind) {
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
      console.log(bolien);
      if (!bolien) {
        const err = new Error("The request is invalid");
        err.status = 400;
        throw err;
      }
    }
    if (benefitType === "diningHall") {
      const listi = ["baseld", "kosherlevel", "mealtimes"];
      const bolien = Object.keys(details).every((key) => listi.includes(key));
      if (!bolien) {
        const err = new Error("The request is invalid");
        err.status = 400;
        throw err;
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

  async function getListbyid(id) {
    const User = await repo().FindUserById(id);
    console.log(User)
    if (!User) {
      const err = new Error("not found");
      err.status = 404;
      throw err;
    }

    return User;
  }

  async function patchUser(id, body) {
    const date = body.decisionDate ? new Date(body.decisionDate) : new Date();
    const targate = new Date(date.getFullYear(), 0, 1);
    const newDate = date - targate;
    const day = Math.floor(newDate / (100 * 60 * 60 * 24)) + 1;
    if (isPrime(day)) {
      const message = { revertd: true, reson: "he budget was cancelled." };
      const user = await getListbyid(id);
      console.log(user)
      const new_message = [...user, ...message];
      console.log(new_message)
      return new_message;
    }
    const { benefitType, details, decisionReason, budgetApproved, startData } = body
    const update = await repo().updateToUser(id,body,day)
    return update
    
  }

  return { postSolder, getListbyid, patchUser };
}

// const a = {'cardprovider':1,'monthlyvalue':2,'validmerchants':3}

// const list = ['cardprovidr','monthlyvalue','validmerchants']
// const bolien = Object.keys(a).every(key => list.includes(key))

// console.log(bolien)
