import { createClientServer } from "utils/supabase/server";
import { ApplicationService } from "services/ApplicationService";
import Image from "next/image";

// Убрали "use server"! Компонент и так серверный по умолчанию.
export async function ApplicationsList() {
  const supabase = await createClientServer();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user || error) {
    return <div>Пожалуйста, войдите в систему, чтобы увидеть заявки.</div>;
  }

  const userId = user.id;

  const { data, error: applicationsError } =
    await ApplicationService.getApplications(supabase, userId);

  console.log(data, applicationsError);
  if (applicationsError) {
    return <div>Ошибка при загрузке заявок.</div>;
  }

  return (
    <div>
      <h2>Ваши заявки</h2>
      {data && data.length > 0 ? (
        <ul>
          {data.map((app) => (
            <li key={app.id}>
              <Image
                src={app.poster_url || "globe.svg"}
                alt={app.position}
                width={100}
                height={100}
              />
              <strong>{app.position}</strong> - {app.company_name} -{" "}
              {app.status?.name}
            </li>
          ))}
        </ul>
      ) : (
        <p>У вас пока нет заявок.</p>
      )}
    </div>
  );
}
