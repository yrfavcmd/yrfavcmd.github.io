import { LuArrowRight } from "react-icons/lu";
import { posts } from "../../lib/content";
import { Link } from "../../hooks";
import { PostCard } from "../Writing";
import SectionHead from "./SectionHead";

export default function WritingPreview() {
  return (
    <section id="writing" className="section">
      <SectionHead index="06" label="Writing" title="Research, blogs and notes" sub="Long reads on robotics research, plus thoughts on growth, technology and building in Africa." />
      <div className="post_grid">
        {posts.slice(0, 3).map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      <div className="center reveal">
        <Link className="btn btn_ghost" to="/writing">
          View all writing <LuArrowRight />
        </Link>
      </div>
    </section>
  );
}
