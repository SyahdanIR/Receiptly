type profileCardProps = {
  fullname: string;
  email: string;
  photo: string | null;
};

export default function ProfileCard({
  fullname,
  email,
  photo,
}: profileCardProps) {
  return (
    <div className="p-4 mx-4 bg-stone-50 backdrop-blur rounded-xl flex items-center gap-3">
      {photo ? (
        <img className="rounded-full w-14 h-14" src={photo} />
      ) : (
        <img src="./DefaultProfile.jpg" className="rounded-full w-10 h-10" />
      )}
      <div>
        <p className="font-semibold text-sm capitalize">{fullname}</p>
        <p className="text-xs text-gray-500">{email}</p>
      </div>
    </div>
  );
}
