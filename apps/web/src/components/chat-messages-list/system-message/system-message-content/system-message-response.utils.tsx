export const formatToolCalls = (queries: string[]) => {
  if (queries.length === 1) {
    return queries[0];
  }

  return queries.map((query, index) => (
    <span key={query}>
      {index === 0 ? query : query.toLocaleLowerCase()}
      {index < queries.length - 1 && ' and '}
    </span>
  ));
};
