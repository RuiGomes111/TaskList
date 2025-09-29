import React from "react";

type TaskInputProps = {
  textInput: string;
  handleText: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

export default function TaskInput({
  textInput,
  handleText,
  handleSubmit,
}: TaskInputProps) {
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 w-full max-w-lg mx-auto"
    >
      <input
        type="text"
        placeholder="Insira a sua Tarefa"
        className="flex-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={textInput}
        onChange={handleText}
        required
      />
      <button
        type="submit"
        className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 transition-colors"
      >
        ✚ Adicionar
      </button>
    </form>
  );
}
