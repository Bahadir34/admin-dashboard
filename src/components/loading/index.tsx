import { FC } from "react";
import { CgSpinner } from "react-icons/cg";

interface Props {
  designs?: string;
}
const Loading: FC<Props> = ({ designs }) => {
  return (
    <div className="grid place-items-center">
      <CgSpinner className={`animate-spin  ${designs} text-blue-500 size-10`} />
    </div>
  );
};

export default Loading;
