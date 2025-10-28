import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    if (!search.trim()) {
      setData(null);
      return;
    }
    const abort = new AbortController();
    const takeTime = setTimeout(() => {
      const res = async () => {
        try {
          setLoading(true);
          const resData = await fetch(
            `https://api.github.com/users/${search}`,
            {
              signal: abort.signal,
            }
          );
          if (!resData.ok) throw new Error("User not found");
          const userData = await resData.json();
          setLoading(false);
          setData(userData);
        } catch(err) {
           console.log(err) 
        }
      };
      res();
    }, 500);

    return () => {
      clearTimeout(takeTime);
      abort.abort();
    };
  }, [search]);

  return (
    <div>
      {/* input name */}
      <input
        type="text"
        onChange={(e) => {
          handleInput(e);
        }}
        value={search}
        placeholder="enter github name"
      />
      {loading && !data && "loading...." }
      {data && (<div>
        {/* name */}
      <div>
        <h1>{(data?.name)? data.name : "no name"}</h1>
      </div>
      {/* image */}
      <div>{(data?.avatar_url)? <img src={`${data.avatar_url}`} alt="no image" /> : "no url"}</div>
      {/* bio */}
      <div>{(data?.bio)? data.bio : "no bio"}</div>
      {/* following and followers */}
      <div>
        <div>{(data?.followers)? data.followers : "0 follwers"}</div>
        <div>{(data?.following)? data.following : "0 following"}</div>
      </div></div>)}
    </div>
  );
}

export default App;
