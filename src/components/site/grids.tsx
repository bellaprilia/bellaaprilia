"use client";
import { postCategories, recommendationCategories, resourceCategories } from "@/lib/site";
import type { Post, Recommendation, Resource } from "@/lib/types";
import { PostCard, RecommendationCard, ResourceCard } from "./cards";
import { FilterTabs } from "./FilterTabs";

export function PostsGrid({ posts }: { posts: Post[] }) {
  return (
    <FilterTabs
      items={posts}
      categories={postCategories}
      gridClass="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      render={(p) => <PostCard post={p} />}
    />
  );
}

export function RecommendationsGrid({ items }: { items: Recommendation[] }) {
  return (
    <FilterTabs
      items={items}
      categories={recommendationCategories}
      gridClass="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
      render={(r) => <RecommendationCard item={r} />}
    />
  );
}

export function ResourcesGrid({ items }: { items: Resource[] }) {
  return (
    <FilterTabs
      items={items}
      categories={resourceCategories}
      gridClass="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      render={(r) => <ResourceCard item={r} />}
    />
  );
}
