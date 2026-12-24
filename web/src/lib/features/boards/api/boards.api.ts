import type { ApiEvent } from '#lib/core/types/api.ts';
import type { Result } from '#lib/core/types/app.ts';
import { BaseService } from '#lib/core/base.service.ts';
import type {
  BoardVisibilityOptionsResponse,
  ChangeBoardVisibilityRequest,
  CreateBoardRequest,
  GetBoardByIdResponse,
  GetBoardDetailsResponse,
  GetBoardsResponse,
  IdResponse,
  PublicBoardDto,
  ReplaceMembersRequest,
  UpdateBoardRequest
} from '#lib/features/boards/types/boards.api.ts';

export class BoardsService extends BaseService {
  getBoards(event?: ApiEvent): Promise<Result<GetBoardsResponse.BoardDto[]>> {
    return this.handleResponse(this.apiClient.fetch('boards', { method: 'GET' }, event));
  }

  getPublicBoards(event?: ApiEvent): Promise<Result<PublicBoardDto[]>> {
    return this.handleResponse(this.apiClient.fetch('boards/public', { method: 'GET' }, event));
  }

  getVisibilityOptions(event?: ApiEvent): Promise<Result<BoardVisibilityOptionsResponse>> {
    return this.handleResponse(
      this.apiClient.fetch('boards/visibility-options', { method: 'GET' }, event)
    );
  }

  getBoard(id: number, event?: ApiEvent): Promise<Result<GetBoardByIdResponse.BoardDto>> {
    return this.handleResponse(
      this.apiClient.fetch(`/boards/${id}/content`, { method: 'GET' }, event)
    );
  }

  getBoardDetails(id: number, event?: ApiEvent): Promise<Result<GetBoardDetailsResponse.BoardDto>> {
    return this.handleResponse(this.apiClient.fetch(`/boards/${id}`, { method: 'GET' }, event));
  }

  createBoard(request: CreateBoardRequest): Promise<Result<IdResponse>> {
    return this.handleResponse(
      this.apiClient.fetch('boards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })
    );
  }

  updateBoard(id: number, request: UpdateBoardRequest): Promise<Result> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })
    );
  }

  changeOwner(id: number, request: { userId: number }): Promise<Result> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${id}/owner`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })
    );
  }

  replaceMembers(id: number, request: ReplaceMembersRequest): Promise<Result> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${id}/members`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })
    );
  }

  changeVisibility(id: number, request: ChangeBoardVisibilityRequest): Promise<Result> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${id}/visibility`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })
    );
  }

  deleteBoard(id: number): Promise<Result> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${id}`, {
        method: 'DELETE'
      })
    );
  }
}
