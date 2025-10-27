export async function fetchQuestions(amount = 10, type = "multiple") {
  const url = `https://opentdb.com/api.php?amount=${amount}&type=${type}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.results;
}
