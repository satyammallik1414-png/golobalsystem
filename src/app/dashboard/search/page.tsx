import { SearchForm } from "./search-form";

export default function SearchPage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Intelligent Content Search</h2>
        <p className="text-muted-foreground">
          Ask a question about your college to get an AI-powered answer based on its documentation.
        </p>
      </div>
      <SearchForm />
    </div>
  );
}
