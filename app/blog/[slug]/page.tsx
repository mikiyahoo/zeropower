export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <main className="pt-24 container mx-auto px-4"><h1 className="text-4xl font-bold">Blog Post: {params.slug}</h1></main>;
}
