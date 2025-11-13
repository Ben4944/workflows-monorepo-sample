async function testStep() {
  "use step";
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { status: "success" };
}

export async function testWorkflow() {
  "use workflow";

  await testStep();
}
