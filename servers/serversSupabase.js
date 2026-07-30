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

  return { cretabudget };
}
